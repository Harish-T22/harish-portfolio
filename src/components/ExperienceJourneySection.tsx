import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { EXPERIENCES, HONORS_AND_CERTS } from '../data/portfolioData';

export function ExperienceJourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="journey" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14 text-center"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
            Career &amp; Milestones
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
            My Engineering <span className="aurora-text">Journey</span>
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] bg-[var(--border-glass)] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-drawn animated aurora beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-4 top-2 w-[3px] rounded-full bg-gradient-to-b from-emerald-400 via-cyan-400 to-indigo-500 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const Icon =
                exp.id === 'education'
                  ? GraduationCap
                  : exp.id === 'community'
                    ? Award
                    : Briefcase;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 40, scale: 0.94, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col md:flex-row md:items-start"
                >
                  {/* Animated node dot */}
                  <div className="absolute left-0 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glow)] bg-[var(--bg-surface-solid)] text-[var(--accent-emerald)] shadow-lg md:left-1/2 md:-translate-x-1/2">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div
                    className={`pl-14 md:w-[46%] md:pl-0 ${
                      isLeft ? 'md:mr-auto md:pr-6' : 'md:ml-auto md:pl-6'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="glass-card tile-interactive rounded-3xl p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs font-semibold text-[var(--accent-emerald)]">
                          {exp.period}
                        </span>
                        <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-chip)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-soft)]">
                          {exp.badge}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-main)]">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--text-soft)]">
                          {exp.organization}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                        {exp.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-soft)] sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-glass)] pt-3">
                        {exp.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-lg bg-[var(--bg-chip)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--text-muted)]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Honors, Speaking & Certifications Grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HONORS_AND_CERTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24, scale: 0.95, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="glass-card tile-interactive rounded-2xl p-5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-[var(--accent-amber)]">
                <Trophy className="h-4 w-4" />
              </div>
              <h3 className="mt-3 font-display text-sm font-bold text-[var(--text-main)]">
                {item.title}
              </h3>
              <p className="mt-1 font-mono-tech text-[10px] text-[var(--accent-emerald)]">
                {item.issuer}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
