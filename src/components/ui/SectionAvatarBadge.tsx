import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

interface SectionAvatarBadgeProps {
  /** Short topic label displayed beside the mini avatar (e.g. "ABOUT ME"). */
  label: string;
  /** Contextual speech bubble text shown when the avatar pops up on scroll/hover. */
  popupNote: string;
  /** Adapts contrast between dark charcoal sections and acid-lime surfaces. */
  variant?: 'dark' | 'lime';
  /** Compact size preset; keeps avatars crisp and proportional beside headings. */
  size?: 'sm' | 'md';
  /** Alignment helper for centered section headers vs left-aligned subheaders. */
  align?: 'center' | 'start';
}

/**
 * Compact animated cutout avatar anchored to each section topic.
 * Pops up with a spring overshoot on scroll-into-view and on hover/tap.
 */
export function SectionAvatarBadge({
  label,
  popupNote,
  variant = 'dark',
  size = 'md',
  align = 'center',
}: SectionAvatarBadgeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.45 });
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [scrollPopped, setScrollPopped] = useState(false);
  const [popCycle, setPopCycle] = useState(0);
  const prevInViewRef = useRef(false);

  useEffect(() => {
    if (inView && !prevInViewRef.current) {
      setPopCycle((c) => c + 1);
      setScrollPopped(true);
      const timer = window.setTimeout(() => setScrollPopped(false), 2600);
      prevInViewRef.current = true;
      return () => window.clearTimeout(timer);
    }
    if (!inView) {
      prevInViewRef.current = false;
      setScrollPopped(false);
    }
  }, [inView]);

  const showPopup = hovered || pinned || scrollPopped;
  const isLime = variant === 'lime';
  const isSmall = size === 'sm';
  const avatarSrc = `${import.meta.env.BASE_URL}ragyam-portrait.png`;

  return (
    <div
      ref={containerRef}
      className={`relative flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}
    >
      <motion.button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => setPinned((p) => !p)}
        aria-label={`${label}: ${popupNote}`}
        aria-pressed={pinned}
        initial={{ opacity: 0, y: 12, scale: 0.84 }}
        animate={{ opacity: 1, y: 0, scale: hovered ? 1.04 : 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 20 }}
        className={`group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border transition-colors ${
          isSmall ? 'py-1 pl-1 pr-3' : 'py-1 pl-1.5 pr-3.5'
        } ${
          isLime
            ? 'border-[#0F1703]/25 bg-[#0F1703] text-[#A8E524] shadow-[0_10px_28px_rgba(15,23,3,0.22)] hover:border-[#0F1703]'
            : 'border-[#A8E524]/35 bg-[#151A16]/95 text-[#F2F2F2] shadow-[0_8px_28px_rgba(168,229,36,0.12)] hover:border-[#A8E524]/75'
        }`}
      >
        {/* Scroll/hover pop-up mini speech bubble above the avatar */}
        <AnimatePresence>
          {showPopup && (
            <motion.span
              key="avatar-popup-bubble"
              initial={{ opacity: 0, y: 8, scale: 0.78 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className={`pointer-events-none absolute -top-8 left-0 z-20 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono-display text-[10px] font-bold tracking-tight shadow-lg ${
                isLime
                  ? 'border border-[#A8E524] bg-[#0F1703] text-[#A8E524]'
                  : 'bg-[#A8E524] text-[#0F1703]'
              }`}
            >
              {popupNote}
              <span
                className={`absolute -bottom-1 left-3.5 h-2 w-2 rotate-45 ${
                  isLime ? 'border-b border-r border-[#A8E524] bg-[#0F1703]' : 'bg-[#A8E524]'
                }`}
              />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Small circular avatar container with pop-up portrait */}
        <span
          className={`relative shrink-0 ${isSmall ? 'h-7 w-7' : 'h-8 w-8 sm:h-9 sm:w-9'}`}
        >
          {/* Pulse ring when scrolled into view */}
          <motion.span
            key={`pulse-${popCycle}`}
            initial={{ scale: 0.85, opacity: 0.75 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#A8E524]"
          />

          <span
            className={`relative flex h-full w-full items-end justify-center overflow-hidden rounded-full ring-1 ${
              isLime
                ? 'bg-[#A8E524] ring-[#A8E524]/70'
                : 'bg-[#A8E524] ring-[#A8E524]/60'
            }`}
          >
            <motion.img
              key={`avatar-pop-${popCycle}`}
              src={avatarSrc}
              alt="Ragyam Sinha avatar"
              width={40}
              height={40}
              draggable={false}
              initial={{ y: 18, scale: 0.72, rotate: -6 }}
              animate={
                hovered || pinned
                  ? { y: -2, scale: 1.26, rotate: -3 }
                  : { y: 1, scale: 1.14, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 390, damping: 16 }}
              className="pointer-events-none h-full w-full select-none object-cover object-[50%_12%]"
            />
          </span>

          {/* Active lime status indicator dot */}
          <span
            className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ${
              isLime
                ? 'bg-[#A8E524] ring-[#0F1703]'
                : 'bg-[#A8E524] ring-[#151A16]'
            }`}
          />
        </span>

        <span
          className={`font-mono-display font-semibold tracking-wider uppercase ${
            isSmall ? 'text-[10px]' : 'text-[11px]'
          } ${isLime ? 'text-[#A8E524]' : 'text-zinc-200 group-hover:text-[#A8E524]'}`}
        >
          {label}
        </span>
      </motion.button>
    </div>
  );
}
