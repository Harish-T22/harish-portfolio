import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MapPin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE, QA_PROMPTS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function AboutAndTerminalSection() {
  const [photoMode, setPhotoMode] = useState<'formal' | 'casual'>('formal');
  const [selectedPromptId, setSelectedPromptId] = useState(QA_PROMPTS[0].id);
  const [typedText, setTypedText] = useState('');

  const activeQa = QA_PROMPTS.find((q) => q.id === selectedPromptId) ?? QA_PROMPTS[0];

  useEffect(() => {
    let idx = 0;
    setTypedText('');
    const full = activeQa.answer;
    const id = window.setInterval(() => {
      idx += 3;
      setTypedText(full.slice(0, idx));
      if (idx >= full.length) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [activeQa]);

  return (
    <section id="about" className="relative z-10 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Interactive 3D-Tilt Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -32, scale: 0.94, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[340px] lg:col-span-5"
        >
          <TiltCard maxTilt={11}>
            <div className="glass-card relative overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={photoMode}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    src={photoMode === 'formal' ? PROFILE.primaryPortrait : PROFILE.casualPortrait}
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="flex items-center gap-1.5 text-xs font-medium">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    Chennai, India
                  </span>
                  <div className="flex rounded-full bg-black/55 p-0.5 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setPhotoMode('formal')}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        photoMode === 'formal'
                          ? 'bg-emerald-500 text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      Pro
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoMode('casual')}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        photoMode === 'casual'
                          ? 'bg-emerald-500 text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      Casual
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Story + Interactive Ask-Harish Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 32, scale: 0.95, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
            About &amp; Interactive Agent
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            Curiosity-driven builder who loves{' '}
            <span className="font-serif-feel font-normal italic aurora-text">
              automating the tedious
            </span>
            .
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-soft)]">
            {PROFILE.extendedBio}
          </p>

          {/* Interactive Q&A Mini-Terminal */}
          <div className="glass-card tile-interactive mt-7 overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-[var(--border-glass)] px-5 py-3">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--text-soft)]">
                <Bot className="h-4 w-4 text-[var(--accent-emerald)]" />
                <span>harish-agent.mcp — Interactive Bio</span>
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
            </div>

            <div className="p-5">
              <div className="flex flex-wrap gap-2">
                {QA_PROMPTS.map((q) => {
                  const active = q.id === selectedPromptId;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedPromptId(q.id)}
                      className={`rounded-xl border px-3 py-1.5 text-left text-xs font-medium transition ${
                        active
                          ? 'border-[var(--border-glow)] bg-emerald-500/15 text-[var(--text-main)]'
                          : 'border-[var(--border-glass)] bg-[var(--bg-chip)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {q.question}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-page)]/70 p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--accent-emerald)]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{activeQa.highlight}</span>
                </div>
                <p className="mt-2 min-h-[4.2rem] text-sm leading-relaxed text-[var(--text-soft)]">
                  {typedText}
                  <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-[var(--accent-emerald)] align-middle" />
                </p>
              </div>
            </div>
          </div>

          {/* Hobby pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--accent-amber)]" />
            {PROFILE.hobbies.map((hobby) => (
              <span
                key={hobby}
                className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-chip)] px-3 py-1 text-xs text-[var(--text-muted)]"
              >
                {hobby}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
