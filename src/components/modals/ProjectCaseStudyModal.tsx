import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Github, Link2, X } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';
import { ResuTrackXMockup } from '../sections/ProjectsSection';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#141715] p-6 text-[#F2F2F2] shadow-2xl sm:p-7"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full bg-[#A8E524]/18 blur-3xl" />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-0.5 text-sm text-[#A8E524]">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#A8E524]/50 text-[#A8E524] transition hover:bg-[#A8E524] hover:text-[#0F1703]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Real First-Page Screenshot Preview inside Modal matching step_34_shot_1 */}
            <div className="relative z-10 mt-5 overflow-hidden rounded-xl border border-[#27272A] bg-[#0E100F]">
              <div className="h-56 w-full overflow-hidden border-b border-[#27272A] sm:h-72">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} first page`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <ResuTrackXMockup />
                )}
              </div>

              <div className="p-5">
                <p className="text-sm leading-relaxed text-[#F2F2F2]">{project.summary}</p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-lg border border-white/10 bg-[#191F19] p-2.5">
                      <div className="text-[10px] text-[#A1A1AA]">{m.label}</div>
                      <div className="mt-0.5 font-mono-display text-xs font-bold text-[#A8E524]">{m.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-2">
                  {project.architecture.map((line) => (
                    <div key={line} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A8E524]" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#27272A] bg-[#191F19] px-2 py-0.5 font-mono-display text-[10px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#191F19] px-3.5 py-2 text-xs font-medium text-white transition hover:border-[#A8E524]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {(project.liveUrl || project.githubUrl) && (
                    <a
                      href={project.liveUrl ?? project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open project link"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A8E524] text-[#0F1703] transition hover:bg-[#c0ef83]"
                    >
                      <Link2 className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
