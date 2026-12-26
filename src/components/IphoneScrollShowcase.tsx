import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, Cpu } from 'lucide-react';
import { IPHONE_SHOWCASE_CHAPTERS } from '../data/portfolioData';

export function IphoneScrollShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameScale = useTransform(scrollYProgress, [0.1, 0.35, 0.75, 0.95], [0.94, 1.02, 1.02, 0.96]);
  const frameRotateY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [-4, 0, 4]);
  const active = IPHONE_SHOWCASE_CHAPTERS[activeIndex];

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative z-10 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
            Engineering Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
            Built for Depth.{' '}
            <span className="aurora-text">Designed to Flow.</span>
          </h2>
        </motion.div>

        {/* Desktop Apple-style Sticky Scroll Showcase (requires ancestor overflow-x: clip, NOT hidden!) */}
        <div className="hidden items-start gap-12 lg:grid lg:grid-cols-12">
          {/* Scrolling Narrative Chapters */}
          <div className="space-y-28 py-8 lg:col-span-5">
            {IPHONE_SHOWCASE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ amount: 0.55 }}
                  onViewportEnter={() => setActiveIndex(idx)}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  className={`glass-card tile-interactive cursor-pointer rounded-3xl p-6 transition-all duration-300 ${
                    isActive
                      ? 'scale-[1.02] border-[var(--border-glow)] opacity-100'
                      : 'opacity-50 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech text-[11px] font-semibold"
                      style={{ color: chapter.accent }}
                    >
                      {chapter.step}
                    </span>
                    <span className="rounded-full bg-[var(--bg-chip)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-soft)]">
                      {chapter.metric}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-main)]">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[var(--text-soft)]">
                    {chapter.tagline}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {chapter.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {chapter.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-[var(--text-soft)]">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: chapter.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Right Sticky Spatial Viewport — locked cleanly as you scroll through all 4 chapters */}
          <div className="lg:sticky lg:top-28 lg:col-span-7" style={{ perspective: '1200px' }}>
            <motion.div
              style={{ scale: frameScale, rotateY: frameRotateY }}
              className="glass-card relative overflow-hidden rounded-[2rem] p-4"
            >
              {/* Dynamic ambient glow matching active chapter */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-25 blur-3xl transition-colors duration-500"
                style={{ backgroundColor: active.accent }}
              />

              <div className="relative z-10 mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--text-soft)]">
                  <Cpu className="h-4 w-4" style={{ color: active.accent }} />
                  <span>{active.step}</span>
                </div>
                <div className="flex gap-1.5">
                  {IPHONE_SHOWCASE_CHAPTERS.map((c, i) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={`Select ${c.title}`}
                      onClick={() => setActiveIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === activeIndex ? 'w-7' : 'w-2 opacity-40 hover:opacity-75'
                      }`}
                      style={{ backgroundColor: c.accent }}
                    />
                  ))}
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#050811]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={active.title}
                    initial={{ opacity: 0, scale: 1.07, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span
                        className="inline-block rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold text-black"
                        style={{ backgroundColor: active.accent }}
                      >
                        {active.metric}
                      </span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">
                        {active.title}
                      </h4>
                      <p className="mt-1 max-w-lg text-xs text-slate-200">{active.tagline}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Compact Bottom Chapter Switcher Bar */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {IPHONE_SHOWCASE_CHAPTERS.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`rounded-xl border px-2.5 py-2 text-left transition ${
                      i === activeIndex
                        ? 'border-[var(--border-glow)] bg-[var(--bg-chip)]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px]" style={{ color: c.accent }}>
                      0{i + 1}
                    </div>
                    <div className="truncate text-[11px] font-semibold text-[var(--text-main)]">
                      {c.title.split(' ')[0]} {c.title.split(' ')[1]}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet Responsive Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:hidden">
          {IPHONE_SHOWCASE_CHAPTERS.map((chapter) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card tile-interactive overflow-hidden rounded-3xl p-4"
            >
              <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-[#050811]">
                <img src={chapter.image} alt={chapter.title} className="h-full w-full object-cover" />
                <span
                  className="absolute bottom-3 left-3 rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-black"
                  style={{ backgroundColor: chapter.accent }}
                >
                  {chapter.metric}
                </span>
              </div>
              <div className="mt-4 px-1">
                <span className="font-mono-tech text-[10px]" style={{ color: chapter.accent }}>
                  {chapter.step}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-main)]">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-soft)]">
                  {chapter.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
