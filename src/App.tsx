import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndTerminalSection } from './components/AboutAndTerminalSection';
import { IphoneScrollShowcase } from './components/IphoneScrollShowcase';
import { ExperienceJourneySection } from './components/ExperienceJourneySection';
import { SkillsMarqueeSection } from './components/SkillsMarqueeSection';
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection';
import { ContactAuroraSection } from './components/ContactAuroraSection';
import { FloatingDock } from './components/FloatingDock';
import { CommandPalette } from './components/CommandPalette';
import { CursorEffects } from './components/CursorEffects';
import { AmbientParticlesCanvas } from './components/canvas/AmbientParticlesCanvas';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'light' || attr === 'dark') return attr;
    }
    return 'dark';
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('harish-aurora-theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        {/* Top Scroll Progress Bar */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed inset-x-0 top-0 z-50 h-[3px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500"
        />

        {showGrid && (
          <div
            aria-hidden="true"
            className="bg-aurora-grid pointer-events-none fixed inset-0 z-0"
          />
        )}

        <CursorEffects theme={theme} />
        <AmbientParticlesCanvas theme={theme} />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid((prev) => !prev)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main className="relative z-10">
          <HeroSection theme={theme} />
          <AboutAndTerminalSection />
          <IphoneScrollShowcase />
          <ExperienceJourneySection />
          <SkillsMarqueeSection />
          <ProjectsShowcaseSection />
          <ContactAuroraSection />
        </main>

        <footer className="relative z-10 border-t border-[var(--border-glass)] px-4 pb-24 pt-8 text-center text-xs text-[var(--text-muted)] sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
            <span className="flex items-center gap-2">
              <img src={PROFILE.logoUrl} alt="HT crest" className="h-5 w-5 object-contain" />
              © {new Date().getFullYear()} {PROFILE.name} · Chennai, India.
            </span>
            <span className="font-mono-tech text-[11px]">
              Press <kbd className="rounded border border-[var(--border-glass)] px-1.5 py-0.5">Ctrl+K</kbd> anytime
            </span>
          </div>
        </footer>

        <FloatingDock />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </MotionConfig>
  );
}
