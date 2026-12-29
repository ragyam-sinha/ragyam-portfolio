import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileSearch, Github, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { SectionAvatarBadge } from '../ui/SectionAvatarBadge';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai-rag', label: 'AI & RAG' },
  { id: 'fullstack-edge', label: 'Full-Stack & Edge' },
  { id: 'realtime-cloud', label: 'Real-Time' },
];

export function ResuTrackXMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#131a15] via-[#0d110e] to-[#080a09] p-5 sm:p-6">
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative z-10 flex items-center justify-between pl-6">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#A8E524]/15 text-[#A8E524]">
            <FileSearch className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono-display text-xs font-bold text-white">ResuTrackX AI</span>
        </div>
        <span className="rounded-full border border-[#A8E524]/40 bg-[#A8E524]/10 px-2.5 py-0.5 font-mono-display text-[10px] text-[#A8E524]">
          BERT + RAG ACTIVE
        </span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-12 gap-3 pt-2">
        <div className="col-span-5 rounded-xl border border-white/10 bg-[#151b16] p-3">
          <div className="text-[10px] text-[#A1A1AA]">Candidate Match</div>
          <div className="mt-1 font-mono-display text-2xl font-bold text-[#A8E524]">92.4%</div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/50">
            <div className="h-full w-[92%] rounded-full bg-[#A8E524]" />
          </div>
          <div className="mt-2 font-mono-display text-[10px] text-zinc-400">200-Resume Benchmark</div>
        </div>
        <div className="col-span-7 space-y-2 rounded-xl border border-white/10 bg-[#151b16] p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-white">
            <Sparkles className="h-3 w-3 text-[#A8E524]" />
            <span>Gemini Grounded RAG Feedback</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-11/12 rounded bg-white/15" />
            <div className="h-2 w-9/12 rounded bg-white/10" />
            <div className="flex flex-wrap gap-1 pt-1">
              {['FastAPI', 'spaCy', 'PyMuPDF', 'BERT', 'TF-IDF'].map((t) => (
                <span key={t} className="rounded bg-[#0E100F] px-1.5 py-0.5 font-mono-display text-[9px] text-[#A8E524]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-display text-[#A1A1AA]">
        <span>PDF Parse: &lt;2s / file</span>
        <span>Auth: JWT + RBAC</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = useMemo(() => {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    return showAll || filter !== 'all' ? list : list.slice(0, 6);
  }, [filter, showAll]);

  return (
    <section id="projects" className="relative bg-[#0E100F] py-24">
      <div className="mx-auto max-w-5xl px-5">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#A8E524]/45 to-transparent" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-20 h-44 w-96 -translate-x-1/2 rounded-full bg-[#A8E524]/14 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="mb-4">
          <SectionAvatarBadge
            label="Selected Work"
            popupNote="8 Real Shipped Builds"
            variant="dark"
            size="md"
            align="center"
          />
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="font-mono-display text-center text-5xl font-normal tracking-tight sm:text-7xl"
        >
          <span className="bg-gradient-to-b from-zinc-200 to-zinc-600 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>

        {/* Animated Sliding-Pill Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-[#0F1703]' : 'border border-[#27272A] bg-[#191F19] text-[#A1A1AA] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#A8E524]"
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Chamfered Project Showcase with Real First-Page Screenshots */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <AnimatePresence mode="sync">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => onSelectProject(project)}
                className="group relative cursor-pointer"
              >
                {/* Chamfered Image Frame */}
                <div className="polygon-project relative h-[280px] w-full overflow-hidden border border-[#27272A] bg-[#141715] transition-colors duration-300 group-hover:border-[#A8E524]/60 sm:h-[330px]">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} first page screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <ResuTrackXMockup />
                  )}

                  {/* Subtle bottom gradient so badge & icons remain razor-sharp */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E100F]/85 via-transparent to-[#0E100F]/25" />

                  {/* Animated Lime Scan Sweep on Hover */}
                  <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#A8E524]/20 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

                  {/* Top-right Quick Links */}
                  <div
                    className="absolute right-3.5 top-3.5 z-30 flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="rounded-md border border-white/15 bg-[#0E100F]/85 p-1.5 text-zinc-200 backdrop-blur-md transition hover:border-[#A8E524] hover:text-[#A8E524]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="rounded-md border border-[#A8E524]/60 bg-[#0E100F]/85 p-1.5 text-[#A8E524] backdrop-blur-md transition hover:bg-[#A8E524] hover:text-[#0F1703]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Hover Overlay Reveal matching anish7.me */}
                  <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center bg-[#0E100F]/88 p-6 pl-9 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:p-8 sm:pl-10">
                    <span className="font-mono-display text-[11px] uppercase tracking-wider text-[#A8E524]">
                      {project.year} · {project.subtitle}
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F2F2F2]">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.metrics.slice(0, 3).map((m) => (
                        <span
                          key={m.label}
                          className="rounded bg-[#191F19] px-2 py-0.5 font-mono-display text-[10px] text-[#A8E524]"
                        >
                          {m.label}: {m.value}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#A8E524] px-4 py-1.5 text-xs font-semibold text-[#0F1703]">
                      <span>Visit / Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>

                {/* Bright Acid-Lime Bottom-Left Label Badge matching anish7.me */}
                <div className="relative z-30 -mt-5 ml-0 inline-block bg-[#A8E524] px-4 py-1.5 font-mono-display text-sm font-semibold text-[#0F1703] shadow-lg transition-transform duration-300 group-hover:translate-x-2">
                  {project.title}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Check Out All toggle matching anish7.me */}
        {filter === 'all' && PROJECTS.length > 6 && (
          <div className="mt-12 text-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll((s) => !s)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#27272A] bg-[#191F19] px-6 py-2.5 text-sm font-medium text-[#F2F2F2] transition hover:border-[#A8E524] hover:text-[#A8E524]"
            >
              <span>{showAll ? 'Show Featured (6)' : `Check out all (${PROJECTS.length})`}</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
