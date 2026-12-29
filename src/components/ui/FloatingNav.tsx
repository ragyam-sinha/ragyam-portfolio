import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText } from 'lucide-react';

interface FloatingNavProps {
  onOpenChat: () => void;
  onOpenResume: () => void;
}

const MENU_ITEMS = [
  { label: 'HOME', href: '#hero', italic: false },
  { label: 'ABOUT', href: '#about', italic: false },
  { label: 'PROJECTS', href: '#projects', italic: false },
  { label: 'RATINGS', href: '#ratings', italic: false },
  { label: 'DISPATCHES', href: '#dispatches', italic: false },
  { label: 'AI-CHAT', action: 'chat' as const, italic: false },
  { label: 'CONTACT', href: '#contact', italic: true },
];

export function RagyamMonogram({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      {/* Left faceted blade */}
      <path d="M20 26L34 14L34 76L20 87Z" fill="#A8E524" />
      {/* Faceted R crown + diagonal kicking leg */}
      <path
        d="M39 14L67 14L81 30L66 49L83 87L64 77L47 50L39 50L39 38L61 38L66 30L60 25L39 25Z"
        fill="#A8E524"
      />
    </svg>
  );
}

export function FloatingNav({ onOpenChat, onOpenResume }: FloatingNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleLinkClick = (item: (typeof MENU_ITEMS)[number]) => {
    setOpen(false);
    if (item.action === 'chat') {
      onOpenChat();
      return;
    }
    if (item.href) {
      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top-Left Minimalist Faceted R Mark matching anish7.me */}
      <a
        href="#hero"
        aria-label="Back to top"
        className="fixed left-4 top-4 z-[90] flex h-11 w-11 items-center justify-center rounded-full bg-[#0E100F]/55 backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95 active:-rotate-12 sm:left-8"
      >
        <RagyamMonogram className="h-7 w-7" />
      </a>

      {/* Top-Right Pill Menu + Expanding Lime Drawer */}
      <div className="fixed right-4 top-5 z-[85] sm:right-6">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: -12 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="lime-surface absolute right-0 top-0 w-[300px] origin-top-right rounded-3xl bg-[#A8E524] p-7 pt-16 text-[#0F1703] shadow-[0_24px_80px_rgba(168,229,36,0.28)] sm:w-[390px] sm:p-9 sm:pt-18"
            >
              <nav aria-label="Primary drawer navigation" className="flex flex-col gap-2">
                {MENU_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04, duration: 0.3 }}
                    onClick={() => handleLinkClick(item)}
                    className={`group flex w-fit cursor-pointer items-center gap-2 text-left text-3xl font-medium tracking-tight text-[#0F1703] transition-transform hover:translate-x-2 sm:text-4xl ${
                      item.italic ? 'font-serif-ital' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-7 flex items-center justify-between border-t border-[#0F1703]/15 pt-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F1703] px-3.5 py-1.5 text-[#A8E524] transition hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume Dossier</span>
                </button>
                <span className="font-mono-display text-[11px] opacity-75">AIR 314 · LC 1729</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Perspective Flip Toggle Pill */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className={`perspective-btn relative z-10 h-10 w-28 cursor-pointer overflow-hidden rounded-full text-xs font-semibold tracking-wider transition-colors ${
            open ? 'bg-[#0E100F] text-[#A8E524]' : 'bg-[#A8E524] text-[#0F1703]'
          }`}
        >
          <div className="perspective-text relative flex h-full w-full items-center justify-center">
            <span className="perspective-face-front absolute flex h-full w-full items-center justify-center">
              {open ? 'CLOSE' : 'MENU'}
            </span>
            <span
              className={`perspective-face-back absolute flex h-full w-full items-center justify-center rounded-full ${
                open ? 'bg-[#A8E524] text-[#0F1703]' : 'bg-[#0E100F] text-[#A8E524]'
              }`}
            >
              {open ? 'CLOSE' : 'MENU'}
            </span>
          </div>
        </button>
      </div>
    </>
  );
}
