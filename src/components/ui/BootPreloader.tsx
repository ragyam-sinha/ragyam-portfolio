import { useEffect } from 'react';
import { motion } from 'framer-motion';

/** Opening screen matching anish7.me: pure black canvas with animated lime stroke-drawn faceted R monogram. */
export function BootPreloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1450);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
      onClick={onDone}
      className="fixed inset-0 z-[120] flex cursor-pointer items-center justify-center bg-black"
    >
      <svg viewBox="0 0 100 100" className="h-48 w-48 sm:h-64 sm:w-64" fill="none" aria-hidden="true">
        {/* Left faceted blade stroke draw -> fill */}
        <motion.path
          d="M20 26L34 14L34 76L20 87Z"
          stroke="#A8E524"
          strokeWidth="1.6"
          strokeLinejoin="round"
          initial={{ pathLength: 0, fill: 'rgba(168, 229, 36, 0)' }}
          animate={{ pathLength: 1, fill: 'rgba(168, 229, 36, 1)' }}
          transition={{
            pathLength: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
            fill: { duration: 0.35, delay: 0.88 },
          }}
        />
        {/* Faceted R crown + kicking leg stroke draw -> fill */}
        <motion.path
          d="M39 14L67 14L81 30L66 49L83 87L64 77L47 50L39 50L39 38L61 38L66 30L60 25L39 25Z"
          stroke="#A8E524"
          strokeWidth="1.6"
          strokeLinejoin="round"
          initial={{ pathLength: 0, fill: 'rgba(168, 229, 36, 0)' }}
          animate={{ pathLength: 1, fill: 'rgba(168, 229, 36, 1)' }}
          transition={{
            pathLength: { duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
            fill: { duration: 0.35, delay: 0.92 },
          }}
        />
      </svg>
    </motion.div>
  );
}
