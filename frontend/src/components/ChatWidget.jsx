/**
 * The assistant, reduced to a corner button. The page is the portfolio now;
 * this is the shortcut for people who would rather ask than scroll.
 *
 * Streaming contract is unchanged: POST /api/chat, SSE frames of
 * `data: {"token": "..."}` terminated by `data: [DONE]`.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Display, Logo, Meta } from './editorial';
import { SUGGESTED_QUESTIONS, SYSTEM_PROMPT } from '../data/profileData';
import { LINKS } from '../data/profile';
import '../styles/chat.css';

function parseMarkdown(text) {
  if (!text) return '';
  const html = text
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^\s*[-•]\s+(.+)/gm, '<li>$1</li>')
    .replace(/^\s*\d+\.\s+(.+)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');
  return `<p>${html}</p>`;
}

function RateLimitNotice({ waitTime, message }) {
  const [countdown, setCountdown] = useState(waitTime || 0);

  useEffect(() => setCountdown(waitTime || 0), [waitTime]);
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <div className="rate-limit">
      <Meta tone="ember">Catching my breath</Meta>
      <p className="t-small tone-muted" style={{ margin: '8px 0 0' }}>
        {countdown > 0
          ? `${message || 'Too many questions at once.'} Try again in ${countdown}s.`
          : 'Ready again — ask away.'}
      </p>
      <div className="rate-limit-links">
        <a className="t-small" href={LINKS.resume} target="_blank" rel="noreferrer">
          Read the résumé ↗
        </a>
        <a className="t-small" href={LINKS.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <a className="t-small" href={LINKS.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </div>
  );
}

export default function ChatWidget({ open, onOpenChange }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) textareaRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onOpenChange(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const sendMessage = useCallback(
    async (text) => {
      const userText = (text ?? input).trim();
      if (!userText || isLoading) return;

      setInput('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';

      const userMsg = { id: Date.now(), role: 'user', content: userText };
      const assistantId = Date.now() + 1;

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: 'assistant', content: '', streaming: true },
      ]);
      setIsLoading(true);

      const patch = (fields) =>
        setMessages((prev) => prev.map((m) => (m.id === assistantId ? { ...m, ...fields } : m)));

      try {
        const history = [...messages, userMsg].map(({ role, content }) => ({ role, content }));

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history, systemPrompt: SYSTEM_PROMPT }),
        });
        if (!response.ok) throw new Error(`Server error: ${response.statusText}`);

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';
        let buffer = '';
        let halted = false;

        while (!halted) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const data = line.slice(6).trim();
            if (!data || data === '[DONE]') continue;

            let parsed;
            try {
              parsed = JSON.parse(data);
            } catch {
              continue;
            }

            if (parsed.error) {
              let info;
              try {
                info = JSON.parse(parsed.error);
              } catch {
                info = { message: parsed.error };
              }
              if (info.type === 'rate_limit') {
                patch({
                  content: info.message,
                  streaming: false,
                  rateLimit: true,
                  waitTime: info.waitTime,
                });
              } else {
                patch({
                  content: info.message || 'Something went wrong.',
                  streaming: false,
                  error: true,
                });
              }
              halted = true;
              break;
            }

            if (parsed.token) {
              accumulated += parsed.token;
              patch({ content: accumulated, streaming: true });
            }
          }
        }

        if (!halted) patch({ streaming: false });
      } catch (err) {
        patch({
          content: err.message || 'Connection failed — the assistant is offline right now.',
          streaming: false,
          error: true,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, messages]
  );

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const onInputChange = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 110)}px`;
  };

  if (!open) {
    return (
      <button className="chat-fab" onClick={() => onOpenChange(true)} aria-label="Ask my AI assistant">
        <span className="pulse" />
        Ask AI
      </button>
    );
  }

  return (
    <>
      <div className="chat-scrim" onClick={() => onOpenChange(false)} />
      <aside className="chat-panel" role="dialog" aria-label="Portfolio assistant">
        <header className="chat-head">
          <div className="chat-head-title">
            <Logo size={20} />
            <Meta tone="ink" bare as="span">
              Portfolio assistant
            </Meta>
          </div>
          <div className="chat-head-actions">
            {messages.length > 0 && <button onClick={() => setMessages([])}>New</button>}
            <button onClick={() => onOpenChange(false)} aria-label="Close assistant">
              Close
            </button>
          </div>
        </header>

        <div className="chat-body">
          {messages.length === 0 ? (
            <div className="chat-welcome">
              <Meta tone="ember">Trained on the whole résumé</Meta>
              <Display size="subtitle" as="h2" style={{ marginTop: 10 }}>
                Ask me anything about Samarth.
              </Display>
              <p className="t-small">
                Experience, the research methodology, the tech stack — I know all of it.
              </p>
              <div className="chat-suggestions">
                {SUGGESTED_QUESTIONS.map((q, i) => (
                  <button className="chat-suggestion" key={q} onClick={() => sendMessage(q)}>
                    <span className="t-numeral">{String(i + 1).padStart(2, '0')}</span>
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div className={`msg ${m.role} ${m.error ? 'error' : ''}`} key={m.id}>
                <Meta className="msg-role" tone={m.role === 'user' ? 'muted' : 'ember'}>
                  {m.role === 'user' ? 'You' : 'Assistant'}
                </Meta>
                {m.rateLimit ? (
                  <RateLimitNotice waitTime={m.waitTime} message={m.content} />
                ) : m.role === 'assistant' ? (
                  <div className="msg-text">
                    <span dangerouslySetInnerHTML={{ __html: parseMarkdown(m.content) }} />
                    {m.streaming && !m.content && (
                      <div className="typing">
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                    {m.streaming && m.content && <span className="caret" />}
                  </div>
                ) : (
                  <div className="msg-text">{m.content}</div>
                )}
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>

        <footer className="chat-foot">
          <div className="chat-input-row">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={onInputChange}
              onKeyDown={onKeyDown}
              placeholder="Ask about his work, research, or stack…"
              disabled={isLoading}
            />
            <button
              className="chat-send"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
            >
              Send
            </button>
          </div>
          <p className="t-small chat-hint">
            The assistant can be wrong — the résumé and LinkedIn are the record.
          </p>
        </footer>
      </aside>
    </>
  );
}
