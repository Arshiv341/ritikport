import 'dotenv/config';
import express from 'express';
import {
  checkRateLimit,
  getGeminiConfig,
  validateChatPayload,
  buildSystemPrompt,
  streamFromGemini,
  prepareSuzuContext,
  OUT_OF_SCOPE_REFUSAL,
  MISSING_KEY_MESSAGE,
} from './suzuEngine.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: '64kb' }));

app.get('/api/suzu/status', (_req, res) => {
  const config = getGeminiConfig();
  res.json({
    configured: config.configured,
    provider: 'gemini',
    model: config.model,
  });
});

app.post('/api/suzu', async (req, res) => {
  const clientIp = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.ip || 'local';
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return res.status(429).json({
      error: `Too many requests. Please wait ${rate.retryAfterSec}s before trying again.`,
    });
  }

  const config = getGeminiConfig();
  if (!config.configured) {
    return res.status(503).json({
      configured: false,
      error: MISSING_KEY_MESSAGE,
    });
  }

  const validation = validateChatPayload(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  // Server-side scope & prompt-injection guard: refuse without calling Gemini
  if (!validation.inScope) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.write(`data: ${JSON.stringify({ text: OUT_OF_SCOPE_REFUSAL })}\n\n`);
    res.write('data: [DONE]\n\n');
    return res.end();
  }

  const retrievedChunks = prepareSuzuContext(validation.messages, validation.activeProfile);
  const systemPrompt = buildSystemPrompt({
    activeProfile: validation.activeProfile,
    retrievedChunks,
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  let streamStarted = false;

  res.on('close', () => {
    if (!res.writableEnded) {
      clearTimeout(timeout);
      controller.abort();
    }
  });

  try {
    await streamFromGemini({
      config,
      systemPrompt,
      messages: validation.messages,
      signal: controller.signal,
      onToken: (token) => {
        if (!streamStarted) {
          streamStarted = true;
          res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache, no-transform');
          res.setHeader('Connection', 'keep-alive');
        }
        res.write(`data: ${JSON.stringify({ text: token })}\n\n`);
      },
    });
    if (!streamStarted) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
    }
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('[Suzu AI Server] Gemini error:', err?.message || 'Unknown error');
    if (!res.headersSent) {
      res.status(502).json({ error: err.message || 'Gemini API error.' });
    } else {
      res.write(`data: ${JSON.stringify({ error: err.message || 'Stream interrupted.' })}\n\n`);
      res.write('data: [DONE]\n\n');
      res.end();
    }
  } finally {
    clearTimeout(timeout);
  }
});

app.listen(PORT, () => {
  const cfg = getGeminiConfig();
  console.log(
    `[Suzu AI Server] Listening on http://localhost:${PORT} | Gemini configured: ${cfg.configured} (${cfg.model})`
  );
});
