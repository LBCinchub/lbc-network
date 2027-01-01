import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { usePrefersReducedMotion } from '@/components/family-tree/hooks';
import ChatMascotScene from '@/components/chat-mascot/ChatMascotScene';
import RobotIntro from '@/components/chat-mascot/RobotIntro';
import { ROBOT_TRICKS, detectRobotTrick } from '@/components/chat-mascot/robotTricks';

const GUIDED = [
  'What is live today?',
  'Which LBC product fits my business?',
  'How do I work with LBC?',
];

const WELCOME =
  "Hi — I'm LBC Network. I can help you explore the whole LBC family: what's live, which product fits your needs, and how to work with us. Psst — I'm also the little robot up top: tell me to run, jump, dance, or take a nap, and watch me go.";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 0, role: 'assistant', content: WELCOME }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [trick, setTrick] = useState(null);
  const trickTimerRef = useRef(null);
  const idRef = useRef(1);
  const openBtnRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
          openBtnRef.current?.focus();
        }
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Robot tricks: a simple command word in the visitor's message makes
  // the mascot robot perform — locally, whatever the reply says. Never
  // under reduced motion (the robot stays politely still).
  const fireTrick = (text) => {
    if (reduced) return;
    const name = detectRobotTrick(text);
    if (!name) return;
    window.clearTimeout(trickTimerRef.current);
    setTrick(name);
    trickTimerRef.current = window.setTimeout(
      () => setTrick(null),
      ROBOT_TRICKS[name].duration,
    );
  };

  useEffect(() => () => window.clearTimeout(trickTimerRef.current), []);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || isLoading) return;
    fireTrick(content);
    const userMsg = { id: idRef.current++, role: 'user', content };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    try {
      const res = await base44.functions.invoke('lbcNetworkAi', { message: content });
      const reply = res?.data?.reply || "I couldn't generate a response right now. Please try again or visit https://lbc.network.";
      setMessages((prev) => [...prev, { id: idRef.current++, role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: idRef.current++, role: 'assistant', content: "Something went wrong on my end. Please try again shortly or visit https://lbc.network." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send();
  };

  return (
    <>
      {isOpen ? (
        <button
          ref={openBtnRef}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-expanded={isOpen}
          aria-label="Close LBC Network chat"
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[#7510C9] to-[#0A74EA] hover:from-[#8B2BE2] hover:to-[#1B86F0] flex items-center justify-center shadow-lg shadow-[#7510C9]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      ) : (
        <button
          ref={openBtnRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-label="Open LBC Network chat"
          className="fixed bottom-6 right-6 z-40 w-[92px] h-[76px] rounded-2xl overflow-hidden shadow-lg shadow-[#7510C9]/30 ring-1 ring-white/15 hover:ring-white/30 hover:scale-[1.03] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
        >
          <ChatMascotScene variant="launcher" trick={trick} />
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="LBC Network chat"
          ref={panelRef}
          className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-[400px] rounded-2xl bg-[#070B14]/95 backdrop-blur-md border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          style={{ maxHeight: 'min(70vh, 560px)' }}
        >
          <ChatMascotScene variant="header" trick={trick} />
          <div className="px-4 py-3 border-b border-t border-white/10 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C084FC]" />
            <h3 className="text-white text-sm font-semibold">LBC Network</h3>
            <span className="ml-auto text-[11px] text-white/35">Ecosystem foundation</span>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#0A74EA] text-white'
                      : 'bg-white/5 text-white/80 border border-white/10'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-xl px-3.5 py-2">
                  <Loader2 className="w-4 h-4 text-white/50 animate-spin" />
                </div>
              </div>
            )}
          </div>

          {messages.length <= 2 && !isLoading && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {GUIDED.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => send(g)}
                  className="px-3 py-1.5 min-h-[36px] rounded-full border border-white/10 bg-white/[0.03] text-[11px] text-white/65 hover:text-white hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
                >
                  {g}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="border-t border-white/10 p-3 flex gap-2">
            <label htmlFor="lbc-network-input" className="sr-only">
              Ask LBC Network
            </label>
            <input
              id="lbc-network-input"
              ref={inputRef}
              type="text"
              value={input}
              maxLength={500}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask LBC Network..."
              disabled={isLoading}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#2E9BFF]/60 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 shrink-0 rounded-lg bg-[#0A74EA] hover:bg-[#1B86F0] disabled:opacity-50 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9BFF]/60"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <RobotIntro />
    </>
  );
}