import { motion } from 'framer-motion';
import { Briefcase, Cpu, FolderGit2, Home, Mail, Sparkles, User } from 'lucide-react';

const DOCK_ITEMS = [
  { href: '#top', label: 'Home', icon: Home },
  { href: '#about', label: 'About', icon: User },
  { href: '#craft', label: 'Craft', icon: Cpu },
  { href: '#journey', label: 'Journey', icon: Briefcase },
  { href: '#skills', label: 'Skills', icon: Sparkles },
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export function FloatingDock() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Quick dock navigation"
        className="glass-card pointer-events-auto flex items-center gap-1 rounded-full px-2.5 py-2 shadow-2xl sm:gap-2"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.href}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              whileHover={{ scale: 1.18, y: -4 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-chip)] hover:text-[var(--accent-emerald)]"
            >
              <Icon className="h-4 w-4" />
              <span className="pointer-events-none absolute -top-8 rounded-lg bg-[var(--bg-surface-solid)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-main)] opacity-0 shadow transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </motion.a>
          );
        })}
      </nav>
    </div>
  );
}
