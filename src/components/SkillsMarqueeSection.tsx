import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, TECH_ROW_ONE, TECH_ROW_TWO, type TechBadge } from '../data/portfolioData';

function MarqueeChip({ item }: { item: TechBadge }) {
  return (
    <div className="glass-card tile-interactive mx-2 flex items-center gap-3 rounded-2xl px-4 py-2.5 hover:scale-105">
      {item.icon ? (
        <img src={item.icon} alt={item.name} className="h-6 w-6 object-contain" />
      ) : (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500 to-indigo-500 px-1.5 font-mono-tech text-[10px] font-bold text-white">
          {item.tag}
        </span>
      )}
      <span className="whitespace-nowrap text-sm font-medium text-[var(--text-main)]">
        {item.name}
      </span>
    </div>
  );
}

export function SkillsMarqueeSection() {
  return (
    <section id="skills" className="relative z-10 overflow-x-clip py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
            Tools &amp; Craft
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
            Technologies I <span className="aurora-text">Build With</span>
          </h2>
        </motion.div>
      </div>

      <div className="marquee-wrap relative space-y-4 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-page)] to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-page)] to-transparent sm:w-32"
        />

        <div className="animate-marquee-left">
          {[...TECH_ROW_ONE, ...TECH_ROW_ONE].map((item, idx) => (
            <MarqueeChip key={`r1-${item.name}-${idx}`} item={item} />
          ))}
        </div>

        <div className="animate-marquee-right">
          {[...TECH_ROW_TWO, ...TECH_ROW_TWO].map((item, idx) => (
            <MarqueeChip key={`r2-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-card tile-interactive rounded-3xl p-6"
          >
            <h3 className="font-display text-lg font-bold text-[var(--text-main)]">{cat.title}</h3>
            <div className="mt-5 space-y-4">
              {cat.items.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-soft)]">{skill.name}</span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {skill.pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-chip)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        cat.accent === 'emerald'
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          : cat.accent === 'indigo'
                            ? 'bg-gradient-to-r from-indigo-500 to-sky-400'
                            : 'bg-gradient-to-r from-amber-500 to-orange-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
