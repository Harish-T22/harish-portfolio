import { useState } from 'react';
import { motion } from 'framer-motion';
import { Command, Download, Grid3x3, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  onOpenCommand: () => void;
}

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'craft', label: 'Craft' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, showGrid, onToggleGrid, onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="glass-card mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2 sm:px-6"
      >
        <a
          href="#top"
          className="group flex items-center gap-3 text-[var(--text-main)] no-underline"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] p-1 transition-transform duration-300 group-hover:scale-105">
            <img
              src={PROFILE.logoUrl}
              alt="Harish Thiyagarajan logo"
              className="h-full w-full object-contain drop-shadow"
            />
          </div>
          <span className="font-display text-sm font-bold tracking-tight sm:text-base">
            {PROFILE.name}
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick command menu"
            className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-muted)] transition hover:border-[var(--border-glow)] hover:text-[var(--text-main)] sm:flex"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
            <span>Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onToggleGrid}
            title={showGrid ? 'Hide background grid' : 'Show background grid'}
            aria-label={showGrid ? 'Hide background grid' : 'Show background grid'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform hover:scale-105 ${
              showGrid
                ? 'border-[var(--border-glow)] bg-emerald-500/15 text-[var(--accent-emerald)]'
                : 'border-[var(--border-glass)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
            }`}
          >
            <Grid3x3 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] text-[var(--text-main)] transition-transform hover:scale-105"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>

          <a
            href={PROFILE.resumePdfUrl}
            download="Harish_Thiyagarajan_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-500/20 transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] text-[var(--text-main)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-soft)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-main)]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-[var(--border-glass)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-chip)] py-2 font-mono-tech text-xs text-[var(--text-main)]"
              >
                <Command className="h-3.5 w-3.5" />
                Quick Menu
              </button>
              <a
                href={PROFILE.resumePdfUrl}
                download="Harish_Thiyagarajan_Resume.pdf"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
