import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { ENGINEERING_DISPATCHES, EXPERIENCE_TIMELINE, RATING_CARDS } from '../../data/portfolioData';
import { SectionAvatarBadge } from '../ui/SectionAvatarBadge';

interface CarouselCard {
  id: string;
  stars: number;
  headline: string;
  body: string;
  author: string;
  sub: string;
  url?: string;
}

const CAROUSEL_ITEMS: CarouselCard[] = [
  ...RATING_CARDS.map((r) => ({
    id: r.id,
    stars: 5,
    headline: `${r.platform} — ${r.headlineMetric}`,
    body: `${r.headlineLabel} (${r.secondaryMetric}). ${r.details.join(' · ')}`,
    author: `${r.platform} · ${r.handle}`,
    sub: `${r.badgeText} · ${r.sourceTag}`,
    url: r.url,
  })),
  {
    id: ENGINEERING_DISPATCHES[0].id,
    stars: 5,
    headline: 'LinkedIn Post — Chattrix Serverless Architecture',
    body: `"${ENGINEERING_DISPATCHES[0].excerpt}" ${ENGINEERING_DISPATCHES[0].body[2]}`,
    author: 'Ragyam Sinha · LinkedIn Draft',
    sub: 'chattrix/linkedin_post.txt · #buildinpublic',
    url: ENGINEERING_DISPATCHES[0].linkUrl,
  },
];

export function RatingsCarouselAndTimelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
  const next = () => setActiveIdx((i) => (i + 1) % CAROUSEL_ITEMS.length);

  const leftIdx = (activeIdx - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length;
  const rightIdx = (activeIdx + 1) % CAROUSEL_ITEMS.length;

  return (
    <section id="ratings" className="relative overflow-hidden bg-[#0E100F] py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-4">
          <SectionAvatarBadge
            label="Verified Metrics"
            popupNote="AIR 314 · 576+ LeetCode"
            variant="dark"
            size="md"
            align="center"
          />
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          className="text-center text-4xl font-medium tracking-tight sm:text-6xl"
        >
          <span className="bg-gradient-to-b from-white to-zinc-600 bg-clip-text text-transparent">
            Ratings &amp; Highlights
          </span>
        </motion.h2>

        {/* Exact Stacked Tilted 3D Carousel matching step_6_shot_7 */}
        <div className="relative mt-12 flex h-[470px] items-center justify-center sm:h-[490px]">
          {[
            { idx: leftIdx, pos: 'left' as const },
            { idx: activeIdx, pos: 'center' as const },
            { idx: rightIdx, pos: 'right' as const },
          ].map(({ idx, pos }) => {
            const card = CAROUSEL_ITEMS[idx];
            const isCenter = pos === 'center';
            const xOffset = pos === 'left' ? '-62%' : pos === 'right' ? '62%' : '0%';
            const rotateDeg = pos === 'left' ? -3 : pos === 'right' ? 3 : 0;

            return (
              <motion.div
                key={`${card.id}-${pos}`}
                onClick={() => {
                  if (pos === 'left') prev();
                  if (pos === 'right') next();
                }}
                animate={{
                  x: xOffset,
                  rotate: rotateDeg,
                  scale: isCenter ? 1 : 0.9,
                  opacity: isCenter ? 1 : 0.55,
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`polygon-testimonial absolute flex h-[410px] w-full max-w-[440px] flex-col justify-between rounded-2xl p-7 shadow-2xl sm:p-9 ${
                  isCenter
                    ? 'lime-surface bg-[#A8E524] text-[#0F1703]'
                    : 'hidden cursor-pointer border border-[#27272A] bg-[#191F19] text-[#F2F2F2] md:flex'
                }`}
              >
                {/* Decorative Quote Icon */}
                <Quote
                  className={`pointer-events-none absolute right-6 top-6 h-14 w-14 ${
                    isCenter ? 'text-[#0F1703]/15' : 'text-white/10'
                  }`}
                />

                <div>
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: card.stars }).map((_, s) => (
                      <Star
                        key={s}
                        className={`h-5 w-5 ${
                          isCenter ? 'fill-[#0F1703] text-[#0F1703]' : 'fill-amber-400 text-amber-400'
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight">{card.headline}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${isCenter ? 'text-[#0F1703]/90' : 'text-zinc-300'}`}>
                    {card.body}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-3 border-t border-current/15 pt-4">
                  <div>
                    <div className="text-xs font-semibold italic">{card.author}</div>
                    <div className={`text-[11px] ${isCenter ? 'text-[#0F1703]/75' : 'text-zinc-400'}`}>{card.sub}</div>
                  </div>
                  {isCenter && card.url && (
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F1703] px-3 py-1 text-[11px] font-medium text-[#A8E524] transition hover:opacity-90"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Square Prev / Next Controls matching step_18_shot_1 */}
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous rating card"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-white transition hover:border-[#A8E524] hover:text-[#A8E524]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono-display text-xs text-[#A1A1AA]">
            {activeIdx + 1} / {CAROUSEL_ITEMS.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next rating card"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#27272A] bg-[#191F19] text-white transition hover:border-[#A8E524] hover:text-[#A8E524]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dispatches, LinkedIn Post & Experience Timeline */}
        <div id="dispatches" className="mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: LinkedIn Post & Engineering Decision Logs */}
          <div className="space-y-4 lg:col-span-6">
            <div className="mb-1">
              <SectionAvatarBadge
                label="Dispatches"
                popupNote="#buildinpublic"
                variant="dark"
                size="sm"
                align="start"
              />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-medium text-white">
                LinkedIn &amp; <span className="font-serif-ital text-3xl text-[#A8E524]">Dispatches</span>
              </h3>
              <a
                href="https://www.linkedin.com/in/ragyam-sinha/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono-display text-xs text-[#A8E524] hover:underline"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {ENGINEERING_DISPATCHES.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ x: 4 }}
                className="rounded-2xl border border-[#27272A] bg-[#191F19] p-5 transition-colors hover:border-[#A8E524]/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-display text-[10px] text-[#A8E524]">
                  <span>{post.type === 'linkedin-post' ? 'LINKEDIN POST' : 'ARCHITECTURE LOG'}</span>
                  <span className="text-[#A1A1AA]">{post.projectRef}</span>
                </div>
                <h4 className="mt-2 text-lg font-medium text-white">{post.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{post.body[0]}</p>
                <a
                  href={post.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-mono-display text-xs text-[#A8E524] hover:underline"
                >
                  <span>{post.linkLabel}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Right: Experience & Education Timeline */}
          <div className="lg:col-span-6">
            <div className="mb-3">
              <SectionAvatarBadge
                label="Journey"
                popupNote="TMSL CSE '27"
                variant="dark"
                size="sm"
                align="start"
              />
            </div>
            <h3 className="text-2xl font-medium text-white">
              Experience &amp; <span className="font-serif-ital text-3xl text-[#A8E524]">Education</span>
            </h3>

            <div className="mt-4 space-y-3 border-l border-[#27272A] pl-5">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ x: 4 }}
                  className="relative rounded-2xl border border-[#27272A] bg-[#191F19] p-4 transition-colors hover:border-[#A8E524]/40"
                >
                  <span className="absolute -left-[25px] top-5 h-2.5 w-2.5 animate-pulse rounded-full bg-[#A8E524]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-display text-[11px] text-[#A8E524]">{item.period}</span>
                    <span className="rounded-full bg-[#0E100F] px-2.5 py-0.5 font-mono-display text-[10px] text-[#A1A1AA]">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="mt-1 text-base font-medium text-white">{item.role}</h4>
                  <p className="text-xs text-[#A1A1AA]">{item.organization}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">{item.highlights[0]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
