import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Download, Moon, Sun, Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const actions = [
    {
      label: 'Jump to About & Interactive Agent',
      hint: '#about',
      run: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to Engineering Journey',
      hint: '#journey',
      run: () => {
        document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to Skills & Marquee',
      hint: '#skills',
      run: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to Featured Projects',
      hint: '#projects',
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Jump to Contact',
      hint: '#contact',
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: theme === 'dark' ? 'Switch to Warm Daylight Theme' : 'Switch to Aurora Dark Theme',
      hint: 'theme',
      icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      hint: 'clipboard',
      icon: copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />,
      run: async () => {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      },
    },
    {
      label: 'Download Resume PDF',
      hint: 'pdf',
      icon: <Download className="h-4 w-4" />,
      run: () => {
        const a = document.createElement('a');
        a.href = PROFILE.resumePdfUrl;
        a.download = 'Harish_Thiyagarajan_Resume.pdf';
        a.click();
        onClose();
      },
    },
  ];

  const filteredActions = actions.filter(
    (a) => !q || a.label.toLowerCase().includes(q) || a.hint.includes(q)
  );
  const filteredProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Menu"
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 p-6 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card flex max-h-[75vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-[var(--bg-surface-solid)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-glass)] px-4 py-3.5">
          <Terminal className="h-4 w-4 text-[var(--accent-emerald)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, theme, or resume..."
            className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="modal-scroll flex-1 overflow-y-auto p-3">
          {filteredActions.length > 0 && (
            <div className="mb-3">
              <div className="px-2 pb-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Quick Actions
              </div>
              {filteredActions.map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={act.run}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs text-[var(--text-main)] transition hover:bg-emerald-500/15"
                >
                  <span className="flex items-center gap-2.5">
                    {act.icon ?? <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />}
                    {act.label}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">{act.hint}</span>
                </button>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Projects
              </div>
              {filteredProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-[var(--text-soft)] transition hover:bg-indigo-500/15"
                >
                  <span className="font-medium text-[var(--text-main)]">{proj.name}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--accent-emerald)]">
                    {proj.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
