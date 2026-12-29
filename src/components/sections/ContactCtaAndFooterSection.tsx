import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SectionAvatarBadge } from '../ui/SectionAvatarBadge';

interface ContactCtaAndFooterSectionProps {
  onOpenChat: () => void;
  onOpenResume: () => void;
}

export function ContactCtaAndFooterSection({ onOpenChat, onOpenResume }: ContactCtaAndFooterSectionProps) {
  const [emailInput, setEmailInput] = useState('');
  const [sentHint, setSentHint] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // True damped-spring elastic guitar-string physics
  const strX = useMotionValue(500);
  const strY = useMotionValue(40);
  const springStrX = useSpring(strX, { stiffness: 300, damping: 14 });
  const springStrY = useSpring(strY, { stiffness: 320, damping: 9, mass: 0.55 });
  const stringPath = useMotionTemplate`M 0 40 Q ${springStrX} ${springStrY} 1000 40`;

  // Magnetic footer circles
  const msgX = useMotionValue(0);
  const msgY = useMotionValue(0);
  const msgSpringX = useSpring(msgX, { stiffness: 200, damping: 18 });
  const msgSpringY = useSpring(msgY, { stiffness: 200, damping: 18 });

  const phoneX = useMotionValue(0);
  const phoneY = useMotionValue(0);
  const phoneSpringX = useSpring(phoneX, { stiffness: 200, damping: 18 });
  const phoneSpringY = useSpring(phoneY, { stiffness: 200, damping: 18 });

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    const subject = encodeURIComponent('Collaboration / Opportunity Inquiry');
    const body = encodeURIComponent(`Hi Ragyam,\n\nPlease reach back out to me at: ${emailInput.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentHint(true);
    setEmailInput('');
    window.setTimeout(() => setSentHint(false), 3500);
  };

  const handleStringMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 1000;
    const relY = ((e.clientY - rect.top) / rect.height) * 80;
    strX.set(relX);
    strY.set(Math.max(4, Math.min(76, relY)));
  };

  const resetString = () => {
    strX.set(500);
    strY.set(40);
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      onOpenResume();
    }
  };

  return (
    <div id="contact" className="relative bg-[#0E100F]">
      {/* Section 6: Lime Horizon Email CTA Card */}
      <section className="px-4 py-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="cta-horizon lime-surface mx-auto max-w-4xl rounded-3xl bg-gradient-to-b from-[#A8E524] to-[#A8E524]/70 px-6 py-16 text-center text-[#0F1703] shadow-[0_24px_90px_rgba(168,229,36,0.18)] sm:px-12 sm:py-20"
        >
          <div className="relative z-10">
            <div className="mb-4">
              <SectionAvatarBadge
                label="Let's Connect"
                popupNote="Say Hello — Open to Work!"
                variant="lime"
                size="md"
                align="center"
              />
            </div>
            <h2 className="text-4xl font-semibold tracking-tight text-[#0F1703] sm:text-5xl">
              Let&apos;s create great things together
            </h2>
            <p className="mt-3 text-base text-[#0F1703]/85">
              Drop your email and I&apos;ll contact you soon ;)
            </p>

            <form
              onSubmit={handleCtaSubmit}
              className="mx-auto mt-10 flex max-w-md items-center rounded-full bg-white/55 p-1.5 pl-5 shadow-inner backdrop-blur-md transition focus-within:bg-white/75"
            >
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="email here..."
                className="w-full bg-transparent text-sm text-[#0F1703] placeholder-[#0F1703]/60 outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Send email inquiry"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#0F1703] transition hover:bg-[#0F1703] hover:text-[#A8E524]"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </form>

            {sentHint && (
              <p className="mt-3 font-mono-display text-xs font-semibold text-[#A8E524]">
                Mail client opened for {PROFILE.email}!
              </p>
            )}
          </div>
        </motion.div>
      </section>

      {/* Section 7: Footer */}
      <footer className="relative border-t border-white/5 bg-[#1E1E1F]/40 pt-14 pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-center">
            <div className="grid grid-cols-2 gap-12 sm:gap-20">
              <div>
                <h3 className="font-mono-display text-xs tracking-widest text-[#A1A1AA]">LINKS</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F2F2F2]">
                  <li>
                    <a href="#hero" className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]">
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#ratings" className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]">
                      Ratings
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenChat}
                      className="inline-block cursor-pointer transition hover:translate-x-1 hover:text-[#A8E524]"
                    >
                      AI Chat
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="inline-block cursor-pointer transition hover:translate-x-1 hover:text-[#A8E524]"
                    >
                      Resume Dossier
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono-display text-xs tracking-widest text-[#A1A1AA]">SOCIALS</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F2F2F2]">
                  <li>
                    <a
                      href="https://github.com/ragyam-sinha"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/ragyam-sinha/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-[#A8E524] transition hover:translate-x-1 hover:underline"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://leetcode.com/u/ragyamsinha/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]"
                    >
                      LeetCode
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com/RagyamSinha"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block transition hover:translate-x-1 hover:text-[#A8E524]"
                    >
                      X (Twitter)
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Magnetic Twin 144x144 Circular CTAs */}
            <div className="flex flex-wrap items-center gap-6">
              <motion.a
                href={`mailto:${PROFILE.email}`}
                style={{ x: msgSpringX, y: msgSpringY }}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  msgX.set((e.clientX - (r.left + r.width / 2)) * 0.25);
                  msgY.set((e.clientY - (r.top + r.height / 2)) * 0.25);
                }}
                onMouseLeave={() => {
                  msgX.set(0);
                  msgY.set(0);
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="glow-primary flex h-36 w-36 cursor-crosshair items-center justify-center rounded-full bg-[#A8E524] text-center text-sm font-semibold text-[#0F1703]"
              >
                Message me
              </motion.a>

              <motion.button
                type="button"
                style={{ x: phoneSpringX, y: phoneSpringY }}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  phoneX.set((e.clientX - (r.left + r.width / 2)) * 0.25);
                  phoneY.set((e.clientY - (r.top + r.height / 2)) * 0.25);
                }}
                onMouseLeave={() => {
                  phoneX.set(0);
                  phoneY.set(0);
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={copyPhone}
                className="flex h-36 w-36 cursor-crosshair flex-col items-center justify-center rounded-full bg-white px-4 text-center text-sm font-semibold text-[#0F1703]"
              >
                <span>{copiedPhone ? 'Copied!' : 'Copy Phone'}</span>
                <span className="mt-1 font-mono-display text-[10px] opacity-70">{PROFILE.phone}</span>
              </motion.button>
            </div>
          </div>

          {/* True Damped-Spring Elastic SVG String Divider */}
          <div className="my-8 w-full">
            <svg
              ref={svgRef}
              onMouseMove={handleStringMove}
              onMouseLeave={resetString}
              viewBox="0 0 1000 80"
              preserveAspectRatio="none"
              className="h-14 w-full cursor-pointer"
              aria-hidden="true"
            >
              <motion.path d={stringPath} stroke="#52525b" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-5xl font-extralight tracking-tight text-white transition-all duration-300 hover:font-semibold sm:text-7xl lg:text-8xl">
                {PROFILE.name}
              </span>
              <span className="text-sm text-[#A1A1AA]">
                aka <span className="font-serif-ital text-xl text-[#F2F2F2]">RAGYAM.DEV</span>
              </span>
            </div>
            <span className="text-xs text-[#A1A1AA]">©copyright 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
