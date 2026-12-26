import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EarthCanvas } from './canvas/EarthCanvas';
import { SocialBrandIcon } from './SocialBrandIcon';

export function ContactAuroraSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please complete your name, email, and message.');
      return;
    }
    const subject = encodeURIComponent(`Freelance / Project Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your mail app with your message ready!');
  };

  return (
    <section id="contact" className="relative z-10 px-4 pb-28 pt-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
            Chennai · Open to New Freelance Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-5xl">
            Let&apos;s Build Something <span className="aurora-text">Awesome Together</span>
          </h2>
        </motion.div>

        {/* Main Row: Contact Form + 3D Rotating Globe */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.95, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-[var(--text-main)]">
                Send a Quick Note
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--accent-emerald)]">
                <Sparkles className="h-3 w-3" />
                Freelance Ready
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Open for freelance engineering, Custom MCP automation, reverse engineering, and 3D web apps.
            </p>

            {/* Quick Email Copy Bar */}
            <div className="tile-interactive mt-5 flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-chip)] p-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 font-mono-tech text-xs font-medium text-[var(--text-main)] hover:text-[var(--accent-emerald)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-[var(--accent-emerald)]">
                  <Mail className="h-4 w-4" />
                </span>
                {PROFILE.email}
              </a>
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface-solid)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--text-main)]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono-tech text-xs text-[var(--text-soft)]">Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-glow)] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono-tech text-xs text-[var(--text-soft)]">Your Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@team.dev"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-glow)] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono-tech text-xs text-[var(--text-soft)]">Project / Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your freelance project, app rebuild, or automation idea..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-glow)] focus:outline-none"
                />
              </label>

              {status && (
                <p className="font-mono-tech text-xs text-[var(--accent-emerald)]">{status}</p>
              )}

              <div className="flex justify-end pt-1">
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Right: 3D Stylized Globe */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.94, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[360px] w-full sm:h-[440px] lg:col-span-6 lg:h-[520px]"
          >
            <EarthCanvas />
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono-tech text-[11px] text-[var(--text-soft)] backdrop-blur-md">
              Chennai, India · Drag to spin 3D Globe
            </div>
          </motion.div>
        </div>

        {/* Relocated Clean Social Media & Profile Strip (Logo-Only Tiles, No Usernames, No Arrows) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl p-5 sm:p-6 md:flex-row"
        >
          {/* Identity Snippet */}
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={PROFILE.primaryPortrait}
                alt={PROFILE.name}
                loading="lazy"
                className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-emerald-500/40"
              />
              <img
                src={PROFILE.logoUrl}
                alt="Harish crest"
                loading="lazy"
                className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-lg border border-[var(--border-glass)] bg-[var(--bg-surface-solid)] p-0.5 shadow"
              />
            </div>
            <div>
              <div className="font-display text-base font-bold text-[var(--text-main)]">
                {PROFILE.name}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[var(--accent-emerald)]" />
                  {PROFILE.location}
                </span>
                <span>·</span>
                <span className="text-[var(--accent-emerald)] font-medium">
                  {PROFILE.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Proper Social Media Logos Only (No usernames, No arrows) */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PROFILE.socials.map((soc) => (
              <motion.a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                title={soc.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="glass-card tile-interactive flex h-13 w-13 items-center justify-center rounded-2xl p-2.5"
              >
                <SocialBrandIcon id={soc.id} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
