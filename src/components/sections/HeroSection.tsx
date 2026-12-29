import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Cloud,
  Code2,
  Cpu,
  Database,
  Github,
  Linkedin,
  Terminal,
  Trophy,
  Twitter,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { RagyamMonogram } from '../ui/FloatingNav';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const GREETINGS = ['Hello', 'Ciao', 'Bonjour', 'Namaste'];

const MARQUEE_PARTNERS = [
  { label: 'TMSL', icon: Cpu },
  { label: 'SAMARTH IIC', icon: Terminal },
  { label: 'CODEVITA 314', icon: Trophy },
  { label: 'LEETCODE 1729', icon: Code2 },
  { label: 'CODECHEF 1715', icon: Award },
  { label: 'CLOUDFLARE', icon: Cloud },
  { label: 'PGVECTOR', icon: Database },
  { label: 'VERCEL', icon: Zap },
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [greetIdx, setGreetIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setGreetIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const word = GREETINGS[greetIdx];

  return (
    <section
      id="hero"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#0E100F] pt-24 pb-8"
    >
      {/* Subtle 60x60 dark-green grid & radial glow */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#A8E524]/10 blur-[140px]" />

      {/* Architectural Rotating SVG Crosshair Accent */}
      <motion.svg
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        className="pointer-events-none absolute left-10 top-20 hidden h-28 w-28 opacity-30 lg:block"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path d="M60 0V120M0 60H120" stroke="url(#limeGrad)" strokeWidth="1" />
        <circle cx="60" cy="60" r="28" stroke="url(#limeGrad)" strokeWidth="1" strokeDasharray="6 4" />
        <defs>
          <linearGradient id="limeGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c2ea31" />
            <stop offset="1" stopColor="#8ce214" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Main Asymmetric Split matching anish7.me */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Chamfered Solid Acid-Lime Frame with Monochrome Suit Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-start"
        >
          <div className="glitch-container polygon-hero relative h-[380px] w-[300px] cursor-crosshair overflow-hidden bg-[#A8E524] shadow-[0_24px_90px_rgba(168,229,36,0.16)] sm:h-[480px] sm:w-[390px]">
            {/* Entrance curtain wipe */}
            <motion.div
              initial={{ y: '0%' }}
              animate={{ y: '-100%' }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
              className="pointer-events-none absolute inset-0 z-30 bg-[#0E100F]"
            />

            {/* Glitch Duplicate Layers */}
            <img
              src={`${import.meta.env.BASE_URL}ragyam-portrait.png`}
              alt=""
              aria-hidden="true"
              className="glitch-layer-1 absolute inset-0 h-full w-full object-cover object-top pt-4"
            />
            <img
              src={`${import.meta.env.BASE_URL}ragyam-portrait.png`}
              alt=""
              aria-hidden="true"
              className="glitch-layer-2 absolute inset-0 h-full w-full object-cover object-top pt-4"
            />

            {/* Main Grayscale Studio Cutout */}
            <img
              src={`${import.meta.env.BASE_URL}ragyam-portrait.png`}
              alt="Ragyam Sinha portrait"
              className="glitch-portrait relative z-10 h-full w-full object-cover object-top pt-4"
            />
          </div>
        </motion.div>

        {/* Right: Greeting, Serif Name, Bio, CTAs & 5 Square Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <h1 className="text-4xl font-medium tracking-tight text-[#F2F2F2] sm:text-6xl">
            <span className="inline-flex font-mono-display">
              <AnimatePresence mode="wait">
                <motion.span key={word} className="inline-flex">
                  {word.split('').map((ch, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                      transition={{ duration: 0.18, delay: idx * 0.025 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </motion.span>
              </AnimatePresence>
            </span>{' '}
            <span>World!</span>
            <br />
            <span className="mt-1 inline-block">
              I&apos;m{' '}
              <span className="font-serif-ital glow-text cursor-crosshair text-5xl text-[#A8E524] sm:text-7xl">
                Ragyam
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            A passionate Full-Stack &amp; AI/ML Engineer with creative thinking. Loves creating sleek architectures
            and resilient software out of the box —{' '}
            <span className="text-[#F2F2F2]">TCS CodeVita AIR 314</span> &amp;{' '}
            <span className="text-[#F2F2F2]">576+ LeetCode</span> solved.
          </p>

          {/* Primary Buttons matching anish7.me */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="glow-primary inline-flex items-center justify-center rounded-md bg-[#A8E524] px-7 py-3 text-sm font-semibold text-[#0F1703] transition hover:bg-[#c0ef83] active:scale-[0.98]"
            >
              My Projects
            </a>

            <a
              href="#about"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-md border border-[#A8E524] bg-[#0E100F] px-7 py-3 text-sm font-medium text-[#F2F2F2] transition-colors hover:text-[#0F1703]"
            >
              <span className="absolute inset-0 -translate-x-full bg-[#A8E524] transition-transform duration-300 ease-out group-hover:translate-x-0" />
              <span className="relative z-10">About Me</span>
            </a>
          </div>

          {/* 5 Dark Square Icon Links with spring hover lift */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/ragyam-sinha"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-[#F2F2F2] transition-colors hover:border-[#A8E524] hover:text-[#A8E524]"
            >
              <Github className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/ragyam-sinha/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-[#F2F2F2] transition-colors hover:border-[#A8E524] hover:text-[#A8E524]"
            >
              <Linkedin className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href="https://leetcode.com/u/ragyamsinha/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-[#F2F2F2] transition-colors hover:border-[#A8E524] hover:text-[#A8E524]"
            >
              <Code2 className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href="https://x.com/RagyamSinha"
              target="_blank"
              rel="noreferrer"
              aria-label="X Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-[#F2F2F2] transition-colors hover:border-[#A8E524] hover:text-[#A8E524]"
            >
              <Twitter className="h-4 w-4" />
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenResume}
              aria-label="Open Resume Dossier"
              title="Resume Dossier"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-[#A8E524] transition-colors hover:border-[#A8E524] hover:bg-[#A8E524] hover:text-[#0F1703]"
            >
              <RagyamMonogram className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Infinite Collaborator / Platform Icon Strip matching anish7.me */}
      <div className="relative z-10 mt-14 w-full overflow-hidden pt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0E100F] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0E100F] to-transparent" />
        <div className="animate-logo-cloud flex w-max items-center gap-14 whitespace-nowrap">
          {[...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-2.5 text-zinc-400/75 transition hover:text-[#A8E524]"
              >
                <Icon className="h-5 w-5" />
                <span className="font-mono-display text-xs font-bold tracking-[0.16em]">{item.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      <span className="sr-only">{PROFILE.location}</span>
    </section>
  );
}
