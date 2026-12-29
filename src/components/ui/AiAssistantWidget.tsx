import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, Volume2, X } from 'lucide-react';
import { RagyamMonogram } from '../ui/FloatingNav';

interface AiAssistantWidgetProps {
  open: boolean;
  onToggle: (next: boolean) => void;
}

interface ChatMsg {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const INITIAL_MSGS: ChatMsg[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: "Hi! I'm Ragyam's AI Assistant. Ask me about his TCS CodeVita AIR 314, LeetCode 1729 rating, projects (CampusDeploy AI, ResuTrackX, StagePass), or contact info!",
  },
];

function answerQuery(q: string): string {
  const s = q.toLowerCase();
  if (s.includes('rating') || s.includes('leetcode') || s.includes('codechef') || s.includes('codevita') || s.includes('rank') || s.includes('gfg') || s.includes('wbjee')) {
    return 'Ragyam holds TCS CodeVita All India Rank 314, LeetCode 1,729 peak rating (576+ problems solved, Top 19.14%, 365 Days Badge), CodeChef 1,715 rating (Rank 1,144/15,000 Div 3), GeeksforGeeks 140+ solved, and WBJEE Rank 6,230.';
  }
  if (s.includes('project') || s.includes('campus') || s.includes('resutrack') || s.includes('stagepass') || s.includes('chattrix') || s.includes('bill')) {
    return 'His flagship builds include CampusDeploy AI (student PaaS + pgvector RAG build debugger), ResuTrackX (BERT + RAG resume screener, 92%+ precision), StagePass (TDD transactional ticketing, 44/44 tests), Shared Bill Splitter (Hono + Cloudflare D1 edge engine), and Chattrix (sub-100ms Ably WebSockets).';
  }
  if (s.includes('stack') || s.includes('skill') || s.includes('tech') || s.includes('ai')) {
    return 'Core stack: C++ (565+ LeetCode), TypeScript, Python, JavaScript; React 18/19, Redux, Zustand, TanStack; Node.js, Express, FastAPI, Hono; PostgreSQL, pgvector, MongoDB, Cloudflare D1; BERT, spaCy, RAG, Gemini API, Docker, and GitHub Actions.';
  }
  if (s.includes('contact') || s.includes('email') || s.includes('phone') || s.includes('hire') || s.includes('college') || s.includes('education')) {
    return 'Ragyam Sinha is pursuing B.Tech CSE (2023–2027) at Techno Main Salt Lake, Kolkata. Reach him at ragyamsinha800@gmail.com or +91-7717757131.';
  }
  return 'Ragyam Sinha is a B.Tech CSE (2027) Full-Stack & AI/ML Engineer with TCS CodeVita AIR 314, 576+ LeetCode problems solved, and 16+ public GitHub repositories. Ask about his "ratings", "projects", "stack", or "contact"!';
}

export function AiAssistantWidget({ open, onToggle }: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMsg[]>(INITIAL_MSGS);
  const [input, setInput] = useState('');

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.04;
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const replyMsg: ChatMsg = { id: `a-${Date.now() + 1}`, role: 'assistant', text: answerQuery(trimmed) };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Ragyam AI Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 right-4 z-[95] flex h-[430px] w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#0E100F] shadow-2xl sm:bottom-24 sm:right-8"
          >
            {/* Lime Header matching step_25_shot_2 */}
            <div className="lime-surface flex items-center justify-between bg-[#A8E524] px-4 py-3 text-[#0F1703]">
              <div className="flex items-center gap-2 font-semibold">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F1703]">
                  <RagyamMonogram className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm">AI Assistant</span>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close AI Assistant"
                className="cursor-pointer rounded p-1 transition hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8E524]/15">
                      <RagyamMonogram className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <div
                    className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#A8E524] font-medium text-[#0F1703]'
                        : 'border border-[#27272A] bg-[#191F19] text-[#F2F2F2]'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.role === 'assistant' && (
                      <button
                        type="button"
                        onClick={() => speak(m.text)}
                        title="Read message aloud"
                        className="mt-1.5 inline-flex cursor-pointer items-center gap-1 text-[10px] text-[#A1A1AA] hover:text-[#A8E524]"
                      >
                        <Volume2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Ratings?', 'Projects?', 'Tech stack?', 'Contact?'].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="cursor-pointer rounded-full border border-[#27272A] bg-[#191F19] px-2.5 py-1 text-[11px] text-[#A1A1AA] transition hover:border-[#A8E524] hover:text-[#A8E524]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#27272A] p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Try asking: "What are Ragyam&apos;s ratings?"'
                className="w-full rounded-full border border-[#A8E524]/60 bg-[#191F19] px-4 py-2 text-xs text-white placeholder-[#A1A1AA] outline-none focus:border-[#A8E524]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#A8E524] text-[#0F1703] transition hover:bg-[#c0ef83]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Lime AI Button matching anish7.me */}
      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label="Toggle AI Assistant"
        className="glow-primary fixed bottom-4 right-4 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#A8E524] to-[#88bb22] text-[#0F1703] transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
      >
        <MessageSquare className="h-5 w-5" />
      </button>
    </>
  );
}
