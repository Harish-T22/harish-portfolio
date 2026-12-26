import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Download, Sparkles, Wand2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpatialHeroCanvas, type SpatialMode } from './canvas/SpatialHeroCanvas';

interface HeroSectionProps {
  theme: 'dark' | 'light';
}

function getGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const id = window.setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setVal(Math.round(target * progress));
      if (frame >= totalFrames) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

const MODE_LABELS: { id: SpatialMode; label: string }[] = [
  { id: 'workstation', label: 'Spatial Studio' },
  { id: 'prism', label: 'Titanium Prism' },
  { id: 'constellation', label: 'Aurora Knot' },
];

export function HeroSection({ theme }: HeroSectionProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [spatialMode, setSpatialMode] = useState<SpatialMode>('workstation');
  const [pulseFeedback, setPulseFeedback] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((p) => (p + 1) % PROFILE.rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const triggerPulseHint = () => {
    setPulseFeedback(true);
    window.setTimeout(() => setPulseFeedback(false), 600);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-x-clip px-4 pb-16 pt-28 sm:px-6 lg:pt-24"
    >
      {/* Multi-layer breathing Aurora Glow */}
      <div
        aria-hidden="true"
        className="aurora-blob pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="aurora-blob pointer-events-none absolute -right-24 bottom-12 h-[440px] w-[440px] rounded-full bg-indigo-500/20 blur-[135px]"
        style={{ animationDelay: '-6s' }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
        {/* Left Identity & Single-Line Shimmer Name */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--text-soft)] backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>{getGreeting()} · Chennai · Open to New Freelance Projects</span>
          </div>

          {/* Single-Line Expressive Name (clean, stable resting state without hover glitch) */}
          <div className="relative inline-block max-w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-amber-400/15 via-emerald-400/15 to-indigo-500/15 blur-2xl"
            />
            <motion.h1
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative font-display text-[1.95rem] font-bold leading-[1.1] tracking-tight sm:whitespace-nowrap sm:text-[2.85rem] lg:text-[3.15rem] xl:text-[3.65rem]"
            >
              <span className="name-shimmer">Harish</span>{' '}
              <span className="font-serif-feel font-normal italic text-[var(--text-main)]">
                Thiyagarajan
              </span>
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="mt-2 h-[2px] w-48 rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-transparent"
            />
          </div>

          <div className="mt-5 h-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIdx}
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2 font-mono-tech text-xs font-medium text-[var(--accent-emerald)] sm:text-sm"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{PROFILE.rotatingRoles[roleIdx]}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-soft)] sm:text-[17px]">
            {PROFILE.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={PROFILE.resumePdfUrl}
              download="Harish_Thiyagarajan_Resume.pdf"
              className="glass-card tile-interactive inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--text-main)]"
            >
              <Download className="h-4 w-4 text-[var(--accent-emerald)]" />
              Download Resume
            </motion.a>
          </div>

          {/* Upgraded Interactive Glass Metric Tiles */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PROFILE.metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.25 + idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card tile-interactive rounded-2xl p-4"
              >
                <div className="font-display text-2xl font-bold text-[var(--accent-emerald)]">
                  {m.display ? m.display : <AnimatedNumber target={m.target} suffix={m.suffix} />}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[var(--text-main)]">
                  {m.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                  {m.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Sculpted 3D Spatial MacBook & Prism Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center lg:col-span-5"
        >
          <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[500px]">
            <SpatialHeroCanvas theme={theme} mode={spatialMode} onPulse={triggerPulseHint} />
          </div>

          <div className="glass-card -mt-2 flex flex-wrap items-center justify-center gap-1.5 rounded-full p-1.5">
            {MODE_LABELS.map((item) => {
              const active = spatialMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSpatialMode(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] transition ${
                    active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="spatialModePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-2.5 flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
            <Wand2
              className={`h-3 w-3 transition-transform ${
                pulseFeedback ? 'scale-125 text-amber-400' : 'text-[var(--accent-emerald)]'
              }`}
            />
            {pulseFeedback ? 'Energy pulsed!' : 'Drag to orbit 3D · Click to pulse'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
