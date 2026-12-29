import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Printer, X } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFILE, PROJECTS, RATING_CARDS, SKILL_CATEGORIES } from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Ragyam Sinha Resume Dossier"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#27272A] bg-[#141715] p-6 text-[#F2F2F2] shadow-2xl sm:p-8 print:max-h-none print:border-0 print:bg-white print:text-black"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#27272A] pb-5">
              <div>
                <h2 className="text-3xl font-bold text-white">{PROFILE.name}</h2>
                <p className="mt-1 text-sm text-[#A8E524]">{PROFILE.tagline}</p>
                <p className="mt-2 font-mono-display text-xs text-[#A1A1AA]">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
              </div>
              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#A8E524] px-4 py-2 text-xs font-semibold text-[#0F1703] transition hover:bg-[#c0ef83]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="cursor-pointer rounded-full border border-[#27272A] bg-[#0E100F] p-2 text-zinc-300 hover:border-[#A8E524] hover:text-[#A8E524]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm text-zinc-200">
              <section>
                <h3 className="font-mono-display text-xs font-bold uppercase tracking-widest text-[#A8E524]">Summary</h3>
                <p className="mt-2 leading-relaxed text-zinc-300">{PROFILE.summary}</p>
              </section>

              <section>
                <h3 className="font-mono-display text-xs font-bold uppercase tracking-widest text-[#A8E524]">
                  Competitive Ratings &amp; Achievements
                </h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {RATING_CARDS.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-2.5 rounded-xl border border-[#27272A] bg-[#0E100F] p-3"
                    >
                      <Award className="h-4 w-4 shrink-0 text-[#A8E524]" />
                      <div>
                        <span className="font-semibold text-white">{r.platform}:</span>{' '}
                        <span className="font-mono-display text-[#A8E524]">{r.headlineMetric}</span>{' '}
                        <span className="text-xs text-[#A1A1AA]">({r.secondaryMetric})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono-display text-xs font-bold uppercase tracking-widest text-[#A8E524]">
                  Technical Skills
                </h3>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="rounded-xl border border-[#27272A] bg-[#0E100F] p-3">
                      <div className="font-mono-display text-xs font-semibold text-white">{cat.title}</div>
                      <div className="mt-1 text-xs text-[#A1A1AA]">{cat.skills.join(' · ')}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono-display text-xs font-bold uppercase tracking-widest text-[#A8E524]">
                  Selected Projects
                </h3>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.slice(0, 6).map((p) => (
                    <div key={p.id} className="rounded-xl border border-[#27272A] bg-[#0E100F] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-white">
                          {p.title} — <span className="font-normal text-[#A8E524]">{p.subtitle}</span>
                        </span>
                        <span className="font-mono-display text-xs text-[#A1A1AA]">{p.year}</span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-300">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono-display text-xs font-bold uppercase tracking-widest text-[#A8E524]">
                  Education &amp; Leadership
                </h3>
                <div className="mt-2.5 space-y-2">
                  {EXPERIENCE_TIMELINE.map((e) => (
                    <div
                      key={e.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/5 pb-2"
                    >
                      <div>
                        <span className="font-semibold text-white">{e.role}</span> ·{' '}
                        <span className="text-[#A1A1AA]">{e.organization}</span>
                      </div>
                      <span className="font-mono-display text-xs text-[#A8E524]">{e.period}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
