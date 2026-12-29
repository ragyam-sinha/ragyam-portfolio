import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { PROJECTS, ProjectItem } from './data/portfolioData';
import { BootPreloader } from './components/ui/BootPreloader';
import { FloatingNav } from './components/ui/FloatingNav';
import { AiAssistantWidget } from './components/ui/AiAssistantWidget';
import { CommandPalette } from './components/ui/CommandPalette';
import { HeroSection } from './components/sections/HeroSection';
import { StickyAboutAndBentoSection } from './components/sections/StickyAboutAndBentoSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { RatingsCarouselAndTimelineSection } from './components/sections/RatingsCarouselAndTimelineSection';
import { ContactCtaAndFooterSection } from './components/sections/ContactCtaAndFooterSection';
import { ProjectCaseStudyModal } from './components/modals/ProjectCaseStudyModal';
import { ResumeModal } from './components/modals/ResumeModal';

export function App() {
  const [booting, setBooting] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id) ?? null;
    setSelectedProject(found);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#0E100F] text-[#F2F2F2]">
        <motion.div
          style={{ scaleX: scrollScaleX }}
          aria-hidden="true"
          className="fixed left-0 right-0 top-0 z-[115] h-[2px] origin-left bg-[#A8E524]"
        />
        <AnimatePresence>{booting && <BootPreloader onDone={() => setBooting(false)} />}</AnimatePresence>

        <FloatingNav onOpenChat={() => setChatOpen(true)} onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <StickyAboutAndBentoSection onOpenResume={() => setResumeOpen(true)} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <RatingsCarouselAndTimelineSection />
        </main>

        <ContactCtaAndFooterSection
          onOpenChat={() => setChatOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <AiAssistantWidget open={chatOpen} onToggle={setChatOpen} />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={handleSelectProjectById}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectCaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
