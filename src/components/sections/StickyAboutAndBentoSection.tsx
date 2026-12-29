import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Database, Monitor, Palette } from 'lucide-react';
import { GITHUB_LANGUAGE_BYTES, LEETCODE_DEEP_DIVE } from '../../data/portfolioData';
import { SectionAvatarBadge } from '../ui/SectionAvatarBadge';
import { TechIconCloud3D } from '../ui/TechIconCloud3D';

function CountUpMetric({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [val, setVal] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

interface StickyAboutAndBentoSectionProps {
  onOpenResume: () => void;
}

export function StickyAboutAndBentoSection({ onOpenResume }: StickyAboutAndBentoSectionProps) {
  const stickyRef = useRef<HTMLDivElement>(null);

  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const springBtnX = useSpring(btnX, { stiffness: 220, damping: 18 });
  const springBtnY = useSpring(btnY, { stiffness: 220, damping: 18 });

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
    btnY.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const resetMagnetic = () => {
    btnX.set(0);
    btnY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotate = useTransform(smooth, [0, 0.35, 0.65, 1], [-8, 0, 0, -6]);
  const scale = useTransform(smooth, [0, 0.35, 0.7, 1], [0.91, 1, 1, 0.93]);

  return (
    <section id="about" className="relative bg-[#0E100F]">
      {/* Part 1: Scroll-Tilted Sticky Acid-Lime Card */}
      <div ref={stickyRef} className="relative min-h-[155svh] overflow-x-clip px-3 py-8 sm:px-6">
        <motion.div
          style={{ rotate, scale }}
          className="lime-surface sticky top-6 mx-auto flex min-h-[86vh] max-w-[1360px] flex-col justify-between rounded-3xl bg-[#A8E524] p-7 text-[#0F1703] shadow-[0_30px_90px_rgba(168,229,36,0.18)] sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="mb-4">
                <SectionAvatarBadge
                  label="About Ragyam"
                  popupNote="Full-Stack & AI/ML"
                  variant="lime"
                  size="sm"
                  align="start"
                />
              </div>
              <p className="text-2xl font-medium leading-[1.22] tracking-tight text-[#0F1703] sm:text-4xl lg:text-[2.75rem]">
                Helping products &amp; teams stand out in the AI era. Together we build systems that are fast,
                fault-tolerant, and always on the cutting edge.
              </p>
            </motion.div>

            <div className="flex flex-col items-start justify-between gap-8 lg:col-span-5 lg:items-end">
              <p className="max-w-sm text-sm leading-relaxed text-[#0F1703]/85 sm:text-base">
                The combination of my competitive DSA rigor (AIR 314 &amp; 576+ LeetCode), full-stack edge engineering,
                and RAG architecture gives me a versatile edge from idea to production.
              </p>

              <motion.button
                type="button"
                style={{ x: springBtnX, y: springBtnY }}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
                whileTap={{ scale: 0.94 }}
                onClick={onOpenResume}
                className="group relative flex h-36 w-36 cursor-crosshair items-center justify-center overflow-hidden rounded-full bg-[#191F19] text-sm font-medium text-white shadow-2xl transition-transform duration-300 hover:scale-105 sm:h-44 sm:w-44"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-300 ease-out group-hover:scale-100" />
                <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors group-hover:text-[#0F1703]">
                  <span>Know More</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            </div>
          </div>

          <div className="mt-12 border-t border-[#0F1703]/15 pt-8">
            <h3 className="text-center text-xl font-medium text-[#0F1703] sm:text-2xl">
              Verified <span className="font-serif-ital text-2xl sm:text-3xl">rankings</span> &amp; engineering output
            </h3>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div className="border-r border-[#0F1703]/15 pr-4 text-center last:border-r-0">
                <div className="text-3xl font-bold tracking-tight sm:text-5xl">
                  <CountUpMetric target={314} prefix="AIR " />
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1703]/75 sm:text-sm">TCS CodeVita Rank</div>
              </div>

              <div className="border-r border-[#0F1703]/15 pr-4 text-center sm:border-r">
                <div className="text-3xl font-bold tracking-tight sm:text-5xl">
                  <CountUpMetric target={576} suffix="+" />
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1703]/75 sm:text-sm">LeetCode Solved (1,729 Peak)</div>
              </div>

              <div className="border-r border-[#0F1703]/15 pr-4 text-center">
                <div className="text-3xl font-bold tracking-tight sm:text-5xl">
                  <CountUpMetric target={1715} />
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1703]/75 sm:text-sm">CodeChef Rating (Div 3)</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold tracking-tight sm:text-5xl">
                  <CountUpMetric target={16} suffix="+" />
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1703]/75 sm:text-sm">GitHub Repos (99 Contribs)</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Part 2: "Focusing on the Best" Bento Grid matching uploaded screenshot */}
      <div id="stack" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="mb-4">
          <SectionAvatarBadge
            label="Tech Stack"
            popupNote="26+ Tools & Frameworks"
            variant="dark"
            size="md"
            align="center"
          />
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          className="text-center text-4xl font-medium tracking-tight sm:text-6xl"
        >
          <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Focusing on the{' '}
          </span>
          <span className="font-serif-ital text-5xl text-[#A8E524] sm:text-7xl">Best</span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Tall Card: Multiple Tech Stack with 3D Colored Icon Cloud */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45 }}
            className="relative flex min-h-[470px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[#27272A] bg-[#141714] p-7 transition-colors hover:border-[#A8E524]/45 lg:col-span-6"
          >
            {/* Subtle top-left olive-lime ambient glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(168,229,36,0.09),transparent_60%)]" />

            {/* Interactive 3D Rotating Colored Tech Icon Cloud */}
            <div className="relative z-10 h-[335px] w-full sm:h-[365px]">
              <TechIconCloud3D />
            </div>

            <div className="relative z-10 mt-2">
              <h3 className="text-2xl font-medium text-white">
                <span className="font-serif-ital text-3xl text-[#A8E524]">Multiple</span> Tech Stack
              </h3>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                I have worked with multiple technologies and frameworks to build scalable and efficient applications.
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Bento Cards */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
            {/* Top-Right Card: Dev & Design */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#141714] p-7 transition-colors hover:border-[#A8E524]/45"
            >
              <div className="flex items-center justify-center gap-3 py-5 sm:gap-5">
                <motion.div
                  whileHover={{ scale: 1.12, rotate: -6 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#222629] text-zinc-200"
                >
                  <Database className="h-5 w-5" />
                </motion.div>

                <div className="relative h-[2px] w-12 overflow-hidden bg-[#27272A] sm:w-16">
                  <motion.span
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#A8E524] to-transparent"
                  />
                </div>

                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 22px rgba(168,229,36,0.35)',
                      '0 0 42px rgba(168,229,36,0.68)',
                      '0 0 22px rgba(168,229,36,0.35)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.08 }}
                  className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#A8E524] text-[#0F1703]"
                >
                  <Monitor className="h-7 w-7" />
                </motion.div>

                <div className="relative h-[2px] w-12 overflow-hidden bg-[#27272A] sm:w-16">
                  <motion.span
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ repeat: Infinity, duration: 1.6, delay: 0.5, ease: 'linear' }}
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#A8E524] to-transparent"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.12, rotate: 6 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#222629] text-zinc-200"
                >
                  <Palette className="h-5 w-5" />
                </motion.div>
              </div>

              <div className="mt-2">
                <h3 className="text-2xl font-medium text-white">
                  Dev &amp; <span className="font-serif-ital text-3xl text-[#A8E524]">Design</span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Excels in both development and design to create a seamless and intuitive user experience.
                </p>
              </div>
            </motion.div>

            {/* Bottom-Right Card: Open to Collaborations with Animated Tilted MacBook Pro */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="group relative flex min-h-[245px] flex-1 flex-col justify-end overflow-hidden rounded-xl border border-[#27272A] bg-[#0B0D0C] p-7 transition-colors hover:border-[#A8E524]/45"
            >
              {/* Subtle woven grid backdrop matching screenshot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 16px)',
                }}
              />

              {/* Tilted Dark MacBook Pro Showcase */}
              <motion.div
                initial={{ rotate: -5, y: 6 }}
                whileHover={{ rotate: -2, y: -2, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-2 w-[78%] max-w-[330px] origin-bottom-right sm:right-2"
              >
                <div className="relative overflow-hidden rounded-t-xl border-2 border-zinc-700/80 bg-[#050608] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                  {/* Notch */}
                  <div className="mx-auto mb-1 h-1.5 w-8 rounded-full bg-zinc-800" />
                  {/* Glowing Display */}
                  <div className="relative flex h-32 flex-col justify-between overflow-hidden rounded-md bg-gradient-to-br from-[#233252] via-[#8f2d38] to-[#1a1520] p-3">
                    <div className="flex items-center justify-between text-[7px] text-white/60">
                      <span>ragyam.dev</span>
                      <span className="rounded bg-white/15 px-1.5 py-0.5 text-white">Open to Build</span>
                    </div>
                    <div className="text-center text-xl font-semibold tracking-tight text-white drop-shadow sm:text-2xl">
                      MacBook Pro
                    </div>
                    <div className="flex items-center justify-between text-[8px] text-white/50">
                      <span>Full-Stack · AI/ML</span>
                      <span>2027</span>
                    </div>
                    {/* Animated shimmer pass across laptop screen */}
                    <motion.div
                      animate={{ x: ['-120%', '220%'] }}
                      transition={{ repeat: Infinity, repeatDelay: 2.5, duration: 1.4, ease: 'easeInOut' }}
                      className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  </div>
                </div>
                <div className="mx-auto h-2 w-[104%] -translate-x-[2%] rounded-b-lg bg-gradient-to-b from-zinc-600 to-zinc-800" />
              </motion.div>

              {/* Foreground Copy with dark bottom readability scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090b0a] via-[#090b0a]/95 to-transparent" />
              <div className="relative z-10 max-w-md pt-32 sm:pt-24">
                <h3 className="text-2xl font-medium text-white">
                  Open to <span className="font-serif-ital text-3xl text-[#A8E524]">Collaborations</span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Whether a small minor project or your next big SaaS, I am always open to collaborations and new
                  projects.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Clean Telemetry Bar beneath Bento Grid preserving GitHub & LeetCode verified metrics */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 grid grid-cols-1 items-center gap-4 rounded-xl border border-[#27272A] bg-[#141714] px-6 py-4 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="mb-1.5 flex items-center justify-between font-mono-display text-[11px] text-[#A1A1AA]">
              <span>GITHUB AUTHORED CODE (1.07 MB)</span>
              <span className="text-[#A8E524]">JS 49.8% · TS 26.9% · CSS 14.1% · PY 2.7%</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#0E100F]">
              {GITHUB_LANGUAGE_BYTES.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                  title={`${lang.name}: ${lang.percent}%`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center lg:col-span-6">
            <div className="rounded-lg bg-[#0E100F] px-2 py-2">
              <div className="font-mono-display text-xs font-bold text-[#A8E524] sm:text-sm">
                {LEETCODE_DEEP_DIVE.easy.solved}E / {LEETCODE_DEEP_DIVE.medium.solved}M / {LEETCODE_DEEP_DIVE.hard.solved}H
              </div>
              <div className="text-[10px] text-[#A1A1AA]">LeetCode 576 Solved</div>
            </div>
            <div className="rounded-lg bg-[#0E100F] px-2 py-2">
              <div className="font-mono-display text-xs font-bold text-white sm:text-sm">140+</div>
              <div className="text-[10px] text-[#A1A1AA]">GFG Problems</div>
            </div>
            <div className="rounded-lg bg-[#0E100F] px-2 py-2">
              <div className="font-mono-display text-xs font-bold text-[#A8E524] sm:text-sm">Checkora #2651</div>
              <div className="text-[10px] text-[#A1A1AA]">Open Source Triage</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
