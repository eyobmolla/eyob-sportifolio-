import { useCallback, useEffect, useState } from 'react';
import { Check, Loader2, MailOpen, Trash2 } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import api, { extractErrorMessage } from '../services/api.js';

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  const loadMessages = useCallback(async () => {
    try {
      const res = await api.get('/contact');
      setMessages(res.data?.messages || []);
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const handleToggleStatus = async (msg) => {
    const nextStatus = msg.status === 'unread' ? 'read' : 'unread';
    try {
      await api.patch(`/contact/${msg._id}`, { status: nextStatus });
      await loadMessages();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
      setStatus({ type: 'success', message: 'Message deleted.' });
      await loadMessages();
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-12 font-mono text-sm text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
        <span>Loading messages...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Inbox Messages</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Review messages submitted through the public portfolio contact form.
        </p>
      </div>

      <StatusBanner status={status} />

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-zinc-400">
          No messages received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-2xl border p-5 ${
                msg.status === 'unread'
                  ? 'border-cyan-400/35 bg-cyan-500/[0.04]'
                  : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold text-white">{msg.subject}</h2>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                        msg.status === 'unread'
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-white/10 text-zinc-400'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    From: {msg.name} ({msg.email}) · {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(msg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-cyan-400/50"
                  >
                    {msg.status === 'unread' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        <span>Mark Read</span>
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Mark Unread</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    aria-label="Delete message"
                    className="rounded-lg border border-rose-400/25 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
