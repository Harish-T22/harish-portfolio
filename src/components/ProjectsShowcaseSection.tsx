import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'AI & MCP',
  'Full-Stack',
  'Systems & Cloud',
  'Security & Data',
];

export function ProjectsShowcaseSection() {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
              Selected Engineering Builds
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
              Featured <span className="aurora-text">Projects</span>
            </h2>
          </motion.div>

          {/* Animated Sliding Filter Tabs */}
          <div className="glass-card flex flex-wrap gap-1 rounded-2xl p-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3.5 py-2 font-mono-tech text-xs transition ${
                    active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.94, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={10} className="h-full">
                  <article
                    onClick={() => setSelected(project)}
                    className="glass-card tile-interactive group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-4"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#070b18]">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                        <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 font-mono-tech text-[10px] text-emerald-300 backdrop-blur-md">
                          {project.category} · {project.year}
                        </span>

                        {project.sourceCodeLink && (
                          <a
                            href={project.sourceCodeLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.name} GitHub`}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition hover:scale-110 hover:bg-emerald-500"
                          >
                            <Code2 className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <div className="mt-4 px-1">
                        <h3 className="font-display text-xl font-bold text-[var(--text-main)] transition-colors group-hover:text-[var(--accent-emerald)]">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[var(--accent-indigo)]">
                          {project.subtitle}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-soft)]">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 px-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-[var(--bg-chip)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-glass)] pt-3 text-xs font-semibold text-[var(--text-main)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                          Explore Case Study
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-emerald)]" />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Case Study Modal rendered in document.body portal so it sits above Navbar & Dock */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-heading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
                onClick={() => setSelected(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="glass-card relative flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-[var(--bg-surface-solid)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface-solid)]/90 text-[var(--text-main)] shadow-md backdrop-blur-md transition hover:scale-105"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="modal-scroll flex-1 overflow-y-auto p-6 sm:p-8">
                    <div className="mb-5 h-52 w-full overflow-hidden rounded-2xl bg-[#070b18]">
                      <img src={selected.image} alt={selected.name} className="h-full w-full object-cover" />
                    </div>

                    <span className="font-mono-tech text-xs text-[var(--accent-emerald)]">
                      {selected.category} · {selected.year}
                    </span>
                    <h3 id="case-study-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
                      {selected.name}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent-indigo)]">{selected.subtitle}</p>

                    <div className="mt-6 space-y-4 text-sm leading-relaxed">
                      <div>
                        <div className="font-mono-tech text-xs uppercase text-[var(--text-muted)]">
                          Challenge
                        </div>
                        <p className="mt-1 text-[var(--text-soft)]">{selected.problem}</p>
                      </div>
                      <div>
                        <div className="font-mono-tech text-xs uppercase text-[var(--text-muted)]">
                          Solution
                        </div>
                        <p className="mt-1 text-[var(--text-soft)]">{selected.solution}</p>
                      </div>
                      <div className="rounded-2xl border border-[var(--border-glow)] bg-emerald-500/10 p-4">
                        <div className="font-mono-tech text-xs uppercase text-[var(--accent-emerald)]">
                          Outcome &amp; Impact
                        </div>
                        <p className="mt-1 font-medium text-[var(--text-main)]">{selected.impact}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {selected.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border border-[var(--border-glass)] bg-[var(--bg-chip)] px-3 py-1 font-mono-tech text-xs text-[var(--text-soft)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {selected.sourceCodeLink && (
                      <div className="mt-6 border-t border-[var(--border-glass)] pt-5">
                        <a
                          href={selected.sourceCodeLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white"
                        >
                          <Code2 className="h-4 w-4" />
                          View Repository on GitHub
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
