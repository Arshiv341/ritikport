import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import '../styles/suzu.css';

const STORAGE_KEY = 'suzu_reference_session_v2';

const CONTEXT_PROMPTS = {
  'software-developer': [
    'What is EvalAI and what was Ritik’s role?',
    'List Ritik’s software engineering projects.',
    'What is his educational background?',
  ],
  devops: [
    'What Docker and Jenkins projects has Ritik built?',
    'What is his Kubernetes experience level?',
    'How can a recruiter contact Ritik?',
  ],
};

function renderPlainTextWithLinks(text) {
  const tokenRegex = /(https?:\/\/[^\s)]+|\/work\/evalai|\/devops)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('http://') || part.startsWith('https://')) {
      return (
        <a key={idx} href={part} target="_blank" rel="noreferrer">
          {part}
        </a>
      );
    }
    if (part === '/work/evalai' || part === '/devops') {
      return (
        <Link key={idx} to={part}>
          {part}
        </Link>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function SuzuAssistant() {
  const { pathname } = useLocation();
  const activeProfile = pathname.startsWith('/devops') ? 'devops' : 'software-developer';

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rateLimitedMsg, setRateLimitedMsg] = useState('');
  const [serverStatus, setServerStatus] = useState({
    checked: false,
    configured: true,
  });

  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages, isLoading, isOpen]);

  // Listen for "Ask Suzu" button in SiteHeader and '/' + 'Escape' keyboard shortcuts
  useEffect(() => {
    const onToggle = () => setIsOpen((v) => !v);
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping =
        tag === 'input' ||
        tag === 'textarea' ||
        document.activeElement?.isContentEditable;

      if (e.key === '/' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('suzu:toggle', onToggle);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('suzu:toggle', onToggle);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 25);

    let cancelled = false;
    fetch('/api/suzu/status')
      .then((res) => (res.ok ? res.json() : { configured: false }))
      .then((data) => {
        if (!cancelled) {
          setServerStatus({ checked: true, configured: Boolean(data.configured) });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setServerStatus({ checked: true, configured: false });
        }
      });

    return () => {
      clearTimeout(focusTimer);
      cancelled = true;
    };
  }, [isOpen]);

  const prompts = useMemo(() => CONTEXT_PROMPTS[activeProfile], [activeProfile]);

  const stopGeneration = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsLoading(false);
  };

  const clearConversation = () => {
    stopGeneration();
    setErrorMsg('');
    setRateLimitedMsg('');
    setMessages([]);
  };

  const sendMessage = async (overrideText) => {
    const text = (overrideText ?? input).trim();
    if (!text || isLoading) return;

    setErrorMsg('');
    setRateLimitedMsg('');

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const assistantId = `a-${Date.now() + 1}`;
    const assistantPlaceholder = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: userMsg.timestamp,
    };

    const nextMessages = [...messages, userMsg, assistantPlaceholder];
    setMessages(nextMessages);
    if (!overrideText) setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const apiHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/suzu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: apiHistory,
          activeProfile,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        if (res.status === 429) {
          setRateLimitedMsg(errData.error || 'Rate limit reached. Please wait before asking again.');
        }
        if (res.status === 503 && errData.configured === false) {
          setServerStatus({ checked: true, configured: false });
        }
        throw new Error(errData.error || `Request failed (${res.status}).`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const dataStr = trimmed.slice(5).trim();
          if (!dataStr || dataStr === '[DONE]') continue;
          try {
            const parsed = JSON.parse(dataStr);
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.text) {
              accumulated += parsed.text;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
              );
            }
          } catch (e) {
            if (e.message && !e.message.includes('JSON')) throw e;
          }
        }
      }

      if (!accumulated) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: 'No response received.' } : m
          )
        );
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId && !m.content ? { ...m, content: 'Stopped.' } : m
          )
        );
      } else {
        setErrorMsg(err.message || 'Unable to reach Suzu AI backend.');
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      }
    } finally {
      abortRef.current = null;
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="suzu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="suzu-backdrop"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            key="suzu-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="suzu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Ask Suzu reference desk"
          >
            <div className="suzu-header">
              <div>
                <h2 className="suzu-title">Ask Suzu</h2>
                <p className="suzu-subtitle">
                  Reference desk ({activeProfile === 'devops' ? 'DevOps' : 'Software'}) · Press / to open
                </p>
              </div>
              <div className="suzu-header-actions">
                {messages.length > 0 && (
                  <button type="button" onClick={clearConversation} className="suzu-icon-btn">
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="suzu-icon-btn"
                  aria-label="Close Suzu"
                >
                  Close
                </button>
              </div>
            </div>

            {serverStatus.checked && !serverStatus.configured && (
              <div className="suzu-notice">
                Gemini API configuration is missing. Please configure GEMINI_API_KEY.
              </div>
            )}

            <div className="suzu-messages">
              {messages.length === 0 && (
                <div className="suzu-empty">
                  Ask a factual question about Ritik Tiwari&apos;s software projects, DevOps work, education, or contact details. Answers are grounded in verified portfolio data and include source links.
                </div>
              )}

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="suzu-msg"
                >
                  <span className="suzu-msg-role">
                    {msg.role === 'user' ? 'You' : 'Suzu'} · {msg.timestamp}
                  </span>
                  <p className="suzu-msg-text">
                    {msg.content
                      ? msg.role === 'assistant'
                        ? renderPlainTextWithLinks(msg.content)
                        : msg.content
                      : 'Loading response...'}
                  </p>
                </motion.div>
              ))}

              {rateLimitedMsg && <div className="suzu-error">{rateLimitedMsg}</div>}
              {errorMsg && !rateLimitedMsg && <div className="suzu-error">{errorMsg}</div>}
              <div ref={endRef} />
            </div>

            <div className="suzu-footer">
              <div className="suzu-prompts">
                {prompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(p)}
                    className="suzu-prompt-btn"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <form
                className="suzu-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Ritik's work..."
                  disabled={isLoading}
                  className="suzu-input"
                  aria-label="Ask Suzu a question"
                />
                {isLoading ? (
                  <button type="button" onClick={stopGeneration} className="suzu-submit-btn">
                    Stop
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="suzu-submit-btn"
                  >
                    Ask
                  </button>
                )}
              </form>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
