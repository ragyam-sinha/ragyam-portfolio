import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Search, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, RATING_CARDS } from '../../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenResume: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
  external?: boolean;
}

export function CommandPalette({ open, onClose, onSelectProject, onOpenResume }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const nav = [
      { id: 'hero', title: 'Home', sub: 'Hero overview & 3D sculpture' },
      { id: 'about', title: 'About & Bento Stack', sub: 'Sticky lime showcase & 3D tech stack' },
      { id: 'projects', title: 'Projects', sub: 'CampusDeploy AI, ResuTrackX, StagePass, Chattrix' },
      { id: 'ratings', title: 'Ratings & Dispatches', sub: 'CodeVita AIR 314, LeetCode 1729, CodeChef 1715' },
      { id: 'contact', title: 'Contact', sub: 'Email CTA & footer links' },
    ].map((item) => ({
      id: `nav-${item.id}`,
      group: 'Section',
      title: item.title,
      subtitle: item.sub,
      keywords: `${item.title} ${item.sub}`,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const projectActions: CommandAction[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Project',
      title: proj.title,
      subtitle: `${proj.subtitle} (${proj.year})`,
      keywords: `${proj.title} ${proj.stack.join(' ')} ${proj.summary}`,
      run: () => {
        onSelectProject(proj.id);
        onClose();
      },
    }));

    const profileActions: CommandAction[] = [
      {
        id: 'resume-modal',
        group: 'Dossier',
        title: 'View Resume Dossier',
        subtitle: 'Education, Experience, Ratings & Projects',
        keywords: 'resume cv pdf education',
        run: () => {
          onOpenResume();
          onClose();
        },
      },
      ...PROFILE.socials.map((soc) => ({
        id: `soc-${soc.label}`,
        group: 'Profile',
        title: `${soc.label} (${soc.handle})`,
        subtitle: soc.url,
        keywords: `${soc.label} ${soc.handle}`,
        external: true,
        run: () => {
          window.open(soc.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      ...RATING_CARDS.slice(0, 4).map((r) => ({
        id: `rate-${r.id}`,
        group: 'Rating',
        title: `${r.platform}: ${r.headlineMetric}`,
        subtitle: `${r.headlineLabel} — ${r.secondaryMetric}`,
        keywords: `${r.platform} ${r.headlineMetric} rating`,
        run: () => {
          document.getElementById('ratings')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      })),
    ];

    return [...nav, ...projectActions, ...profileActions];
  }, [onClose, onOpenResume, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 10);
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q),
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#27272A] bg-[#141715] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#27272A] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#A8E524]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, rating (CodeVita, LeetCode), or link..."
                className="w-full bg-transparent text-sm text-white placeholder-[#A1A1AA] outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-sm text-[#A1A1AA]">
                  <Terminal className="mb-2 h-5 w-5 text-[#A8E524]" />
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-[#A8E524]/15"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#0E100F] px-1.5 py-0.5 font-mono-display text-[10px] text-[#A8E524]">
                          {item.group}
                        </span>
                        <span className="text-sm font-medium text-white">{item.title}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.subtitle}</p>
                    </div>
                    {item.external ? (
                      <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500" />
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#A8E524]" />
                    )}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
