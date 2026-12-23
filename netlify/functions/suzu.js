import {
  checkRateLimit,
  getGeminiConfig,
  validateChatPayload,
  buildSystemPrompt,
  streamFromGemini,
  prepareSuzuContext,
  OUT_OF_SCOPE_REFUSAL,
  MISSING_KEY_MESSAGE,
} from '../../server/suzuEngine.js';

export default async (req) => {
  const url = new URL(req.url);

  if (req.method === 'GET' && url.pathname.endsWith('/status')) {
    const config = getGeminiConfig();
    return Response.json({
      configured: config.configured,
      provider: 'gemini',
      model: config.model,
    });
  }

  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const clientIp = req.headers.get('x-nf-client-connection-ip') || 'netlify-client';
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return Response.json(
      { error: `Too many requests. Retry in ${rate.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  const config = getGeminiConfig();
  if (!config.configured) {
    return Response.json(
      {
        configured: false,
        error: MISSING_KEY_MESSAGE,
      },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validation = validateChatPayload(body);
  if (!validation.valid) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  const encoder = new TextEncoder();

  // Server-side scope & prompt-injection guard: refuse without calling Gemini
  if (!validation.inScope) {
    const refusalStream = new ReadableStream({
      start(controller) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: OUT_OF_SCOPE_REFUSAL })}\n\n`)
        );
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });
    return new Response(refusalStream, {
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    });
  }

  const retrievedChunks = prepareSuzuContext(validation.messages, validation.activeProfile);
  const systemPrompt = buildSystemPrompt({
    activeProfile: validation.activeProfile,
    retrievedChunks,
  });

  const stream = new ReadableStream({
    async start(controller) {
      const abortController = new AbortController();
      const timeout = setTimeout(() => abortController.abort(), 28_000);
      try {
        await streamFromGemini({
          config,
          systemPrompt,
          messages: validation.messages,
          signal: abortController.signal,
          onToken: (token) => {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: token })}\n\n`));
          },
        });
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      } catch (err) {
        console.error('[Suzu Netlify Function] Gemini error:', err?.message || 'Unknown error');
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ error: err.message || 'Gemini API stream error.' })}\n\n`
          )
        );
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      } finally {
        clearTimeout(timeout);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
};
