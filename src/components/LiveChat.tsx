import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Users } from 'lucide-react';
import type { ChatMessage } from '../types/streamly';
import { formatViews } from '../data/demoData';

interface LiveChatProps {
  initialMessages: ChatMessage[];
  viewerCount: number;
  creatorName: string;
}

export function LiveChat({ initialMessages, viewerCount, creatorName }: LiveChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(initialMessages);
  }, [creatorName, initialMessages]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        user: 'You',
        color: '#53FC18',
        text,
        time: 'now',
      },
    ]);
    setDraft('');
  }

  return (
    <section
      aria-label="Stream chat"
      className="rounded-xl bg-[#14171A] border border-white/[0.08] overflow-hidden flex flex-col"
    >
      <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#53FC18]" />
          <h2 className="font-display text-sm font-semibold text-white">Stream chat</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-xs text-[#9CA3AF] font-mono tabular-nums">
            <Users className="w-3.5 h-3.5" />
            {formatViews(viewerCount)}
          </span>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="text-xs text-[#9CA3AF] hover:text-white transition-colors"
          >
            {isOpen ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {isOpen && (
        <>
          <div
            ref={listRef}
            className="h-64 lg:h-80 overflow-y-auto px-4 py-3 space-y-2.5 text-sm"
          >
            <p className="text-[11px] text-[#6B7280] pb-1">
              Demo chat room for {creatorName}. Messages stay in your current session.
            </p>
            {messages.map((msg) => (
              <div key={msg.id} className="leading-snug break-words">
                <span
                  className="font-semibold mr-1.5"
                  style={{ color: msg.color }}
                >
                  {msg.user}
                  {msg.isCreator && (
                    <span className="ml-1 px-1 py-0.2 rounded bg-[#53FC18]/20 text-[#53FC18] text-[10px] font-bold uppercase align-middle">
                      Host
                    </span>
                  )}
                </span>
                <span className="text-[#E5E7EB]">{msg.text}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3 border-t border-white/[0.08] flex items-center gap-2 bg-[#101316]"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Send a message..."
              maxLength={180}
              className="flex-1 h-9 px-3 rounded-lg bg-[#1A1E23] border border-white/[0.08] text-sm text-white placeholder-[#6B7280] focus:outline-none focus:border-[#53FC18]/60"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send message"
              className="min-w-[36px] min-h-[36px] rounded-lg bg-[#53FC18] hover:bg-[#45DA12] disabled:opacity-40 disabled:cursor-not-allowed text-[#080A0C] flex items-center justify-center transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      )}
    </section>
  );
}
