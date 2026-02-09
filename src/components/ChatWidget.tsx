import { useEffect, useRef, useState } from 'react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

interface ChatWidgetProps {
  topic: string;
  subtopic: string;
}

export function ChatWidget({ topic, subtopic }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, isOpen, loading]);

  const sendMessage = async () => {
    const question = input.trim();
    if (!question || loading) return;

    setError(null);
    setLoading(true);
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: question }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, subtopic, question }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      const data = await response.json();
      const answer = data?.answer?.toString().trim() || 'I don’t know.';

      setMessages((prev) => [...prev, { role: 'assistant', content: answer }]);
    } catch (err) {
      setError('Sorry, something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button type="button" className="chat-fab" onClick={() => setIsOpen(true)}>
        Ask Doubt
      </button>

      {isOpen && (
        <div className="chat-panel" role="dialog" aria-label="Ask Doubt">
          <div className="chat-header">
            <div className="chat-title">
              <span>Ask Doubt</span>
              <small>{subtopic}</small>
            </div>
            <button type="button" className="chat-close" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>

          <div className="chat-messages" ref={listRef}>
            {messages.length === 0 && !loading && (
              <div className="chat-empty">Ask a question about this lesson.</div>
            )}
            {messages.map((msg, index) => (
              <div key={`${msg.role}-${index}`} className={`chat-bubble ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {loading && <div className="chat-bubble assistant">Thinking…</div>}
            {error && <div className="chat-error">{error}</div>}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your question…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') sendMessage();
              }}
            />
            <button type="button" onClick={sendMessage} disabled={loading}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
