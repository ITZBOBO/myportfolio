import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Send, X, ArrowUpRight, Download, RotateCcw } from 'lucide-react';
import {
  askBoboAI,
  INITIAL_SUGGESTIONS,
  type BoboActionLink,
} from '@/lib/boboKnowledge';
import { trackVisitorAction } from '@/lib/visitorTracker';

const BoboPet3D = lazy(() => import('./BoboPet3D'));

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  actions?: BoboActionLink[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'bot',
  text: "Hi! I'm Bobo's AI — Agboola Enoch's 3D portfolio companion. Ask me anything about Enoch, his projects, tech stack, certifications, or how to hire him!",
};

const BoboPetAI = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [greetingDismissed, setGreetingDismissed] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [lastTopicId, setLastTopicId] = useState<string | null>(null);
  const [followOffset, setFollowOffset] = useState({ x: 0, y: 0 });

  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const trackedChatRef = useRef(false);
  const waveTimeoutRef = useRef<number | null>(null);

  const triggerWave = (duration = 2000) => {
    setIsWaving(true);
    if (waveTimeoutRef.current) window.clearTimeout(waveTimeoutRef.current);
    waveTimeoutRef.current = window.setTimeout(() => setIsWaving(false), duration);
  };

  // Entrance wave + greeting pop-up after brief pause
  useEffect(() => {
    const t1 = window.setTimeout(() => {
      triggerWave(2800);
      setShowGreeting(true);
    }, 1200);
    return () => {
      window.clearTimeout(t1);
      if (waveTimeoutRef.current) window.clearTimeout(waveTimeoutRef.current);
    };
  }, []);

  // Gentle magnetic follow drift along the bottom-right space while moving
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setFollowOffset({
        x: Math.max(-18, Math.min(6, nx * 12)),
        y: Math.max(-14, Math.min(8, ny * 10)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-scroll chat to newest message
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, chatOpen]);

  // Focus input when opening chat
  useEffect(() => {
    if (chatOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [chatOpen]);

  // Allow Command Palette or external triggers to open Bobo AI chat
  useEffect(() => {
    const onOpenEvent = () => {
      setChatOpen(true);
      setShowGreeting(false);
      triggerWave(1800);
    };
    window.addEventListener('open-bobo-ai', onOpenEvent);
    return () => window.removeEventListener('open-bobo-ai', onOpenEvent);
  }, []);

  // Close chat on Escape
  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chatOpen]);

  const openChat = () => {
    setChatOpen(true);
    setShowGreeting(false);
    triggerWave(1800);
    if (!trackedChatRef.current) {
      trackedChatRef.current = true;
      trackVisitorAction('Opened Bobo AI Pet');
    }
  };

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const [reply] = await Promise.all([
      askBoboAI(trimmed, lastTopicId),
      new Promise((resolve) => window.setTimeout(resolve, 380)),
    ]);

    if (reply.emotion === 'wave') triggerWave(2000);
    setLastTopicId(reply.topicId);
    if (reply.followUps && reply.followUps.length > 0) {
      setSuggestions(reply.followUps);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `b_${Date.now()}`,
        role: 'bot',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setSuggestions(INITIAL_SUGGESTIONS);
    setLastTopicId(null);
    triggerWave(1800);
  };

  return (
    <div
      className="fixed bottom-4 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end pointer-events-none"
      aria-live="polite"
    >
      {/* Interactive Chat Popup */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Chat with Bobo's AI"
          className="pointer-events-auto mb-2 w-[calc(100vw-1.5rem)] sm:w-[385px] h-[520px] max-h-[75vh] rounded-2xl bg-[#0B0F1F]/95 border border-white/[0.12] shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Chat Header */}
          <div className="shrink-0 px-4 py-3.5 border-b border-white/[0.08] bg-[#080B16]/90 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Custom Mini Bobo's AI Astro-Cat Logo */}
              <div className="w-9 h-9 rounded-xl bg-[#111730] border border-primary/40 flex items-center justify-center shadow-[0_4px_14px_rgba(99,102,241,0.35)] overflow-hidden shrink-0">
                <svg
                  viewBox="0 0 64 64"
                  className="w-7 h-7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="miniPetGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#A855F7" />
                    </linearGradient>
                  </defs>
                  <path d="M16 26 L12 10 L27 18 Z" fill="#1B2242" stroke="url(#miniPetGrad)" strokeWidth="2.4" strokeLinejoin="round" />
                  <path d="M48 26 L52 10 L37 18 Z" fill="#1B2242" stroke="url(#miniPetGrad)" strokeWidth="2.4" strokeLinejoin="round" />
                  <rect x="11" y="17" width="42" height="37" rx="16" fill="#151B36" stroke="url(#miniPetGrad)" strokeWidth="2.4" />
                  <rect x="17" y="25" width="30" height="19" rx="8" fill="#070A16" stroke="#6366F1" strokeOpacity="0.45" strokeWidth="1.2" />
                  <circle cx="26" cy="34" r="3" fill="#818CF8" />
                  <circle cx="27" cy="33" r="1" fill="#FFFFFF" />
                  <circle cx="38" cy="34" r="3" fill="#A78BFA" />
                  <circle cx="39" cy="33" r="1" fill="#FFFFFF" />
                  <path d="M29 39 Q32 41.5 35 39" stroke="#C4B5FD" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-sm font-bold text-white leading-none">
                    Bobo&apos;s AI
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Ask anything about Agboola Enoch
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close Bobo AI chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message Feed */}
          <div
            ref={chatScrollRef}
            className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5 bobo-chat-scroll"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white rounded-br-sm'
                      : 'bg-white/[0.05] border border-white/[0.08] text-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.actions.map((act) => (
                      <a
                        key={act.label}
                        href={act.href}
                        target={act.external ? '_blank' : undefined}
                        rel={act.external ? 'noopener noreferrer' : undefined}
                        download={act.download ? 'Enoch_Agboola_CV_2026.pdf' : undefined}
                        onClick={() => {
                          if (act.href.startsWith('#')) setChatOpen(false);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-primary/15 text-indigo-300 border border-primary/30 hover:bg-primary/25 hover:text-white transition-colors"
                      >
                        {act.download ? (
                          <Download className="w-3 h-3" />
                        ) : (
                          <ArrowUpRight className="w-3 h-3" />
                        )}
                        {act.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm bg-white/[0.05] border border-white/[0.08] px-3.5 py-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:140ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:280ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Dynamic Follow-Up & Quick Question Chips */}
          <div className="shrink-0 px-3.5 py-2.5 border-t border-white/[0.06] bg-white/[0.02] flex flex-wrap gap-1.5">
            {suggestions.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendQuestion(q)}
                disabled={isTyping}
                className="px-2.5 py-1.5 rounded-lg text-[11px] leading-tight bg-white/[0.05] border border-white/[0.1] text-slate-200 hover:text-white hover:border-primary/50 hover:bg-primary/20 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 p-3 border-t border-white/[0.08] bg-[#080B16] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, CV..."
              className="flex-1 bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white hover:brightness-110 disabled:opacity-45 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Greeting Speech Bubble */}
      {!chatOpen && showGreeting && !greetingDismissed && (
        <div className="pointer-events-auto relative mb-1 mr-2 max-w-[205px] sm:max-w-[235px] rounded-2xl rounded-br-sm bg-[#0D1224]/95 border border-primary/35 px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.65)] backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGreetingDismissed(true);
              setShowGreeting(false);
            }}
            aria-label="Dismiss greeting"
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#11162B] border border-white/[0.14] text-slate-400 hover:text-white flex items-center justify-center text-[10px]"
          >
            <X className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={openChat}
            className="text-left block w-full cursor-pointer group"
          >
            <p className="text-xs text-slate-200 leading-snug">
              Hi! I&apos;m{' '}
              <span className="font-semibold text-indigo-300">Bobo&apos;s AI</span>{' '}
              — ask me anything about Enoch &amp; his portfolio!
            </p>
            <span className="inline-block mt-1 text-[10px] font-medium text-[#A78BFA] group-hover:underline">
              Click to chat →
            </span>
          </button>
        </div>
      )}

      {/* Real-Time 3D WebGL Astro-Cat Mascot Button */}
      <button
        type="button"
        onClick={() => (chatOpen ? setChatOpen(false) : openChat())}
        onMouseEnter={() => triggerWave(1800)}
        aria-label={chatOpen ? "Close Bobo's AI chat" : "Chat with Bobo's AI"}
        style={{
          transform: chatOpen
            ? 'translate3d(0, 0, 0)'
            : `translate3d(${followOffset.x}px, ${followOffset.y}px, 0)`,
        }}
        className="pointer-events-auto group relative w-[78px] h-[78px] sm:w-[104px] sm:h-[104px] lg:w-[112px] lg:h-[112px] flex items-center justify-center transition-transform duration-500 ease-out focus:outline-none cursor-pointer"
      >
        <span
          className="absolute inset-3 rounded-full bg-gradient-to-tr from-[#6366F1]/30 to-[#A855F7]/25 blur-xl group-hover:opacity-100 opacity-75 transition-opacity pointer-events-none"
          aria-hidden="true"
        />
        <Suspense
          fallback={
            <div className="w-16 h-16 rounded-full bg-[#111730] border border-primary/40 flex items-center justify-center text-indigo-300 font-display text-xs font-bold">
              AI
            </div>
          }
        >
          <BoboPet3D isWaving={isWaving} isChatOpen={chatOpen} />
        </Suspense>
      </button>

      <style>{`
        .bobo-chat-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .bobo-chat-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .bobo-chat-scroll::-webkit-scrollbar-thumb {
          background: rgba(129, 140, 248, 0.28);
          border-radius: 9999px;
        }
        .bobo-chat-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(129, 140, 248, 0.5);
        }
      `}</style>
    </div>
  );
};

export default BoboPetAI;
