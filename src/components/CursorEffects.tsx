import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CursorEffects({ theme }: { theme: 'dark' | 'light' }) {
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const glowX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: glowX,
        y: glowY,
        translateX: '-50%',
        translateY: '-50%',
        background:
          theme === 'dark'
            ? 'radial-gradient(circle, rgba(16,185,129,0.14) 0%, rgba(99,102,241,0.08) 38%, transparent 70%)'
            : 'radial-gradient(circle, rgba(16,185,129,0.11) 0%, rgba(245,185,66,0.08) 40%, transparent 70%)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-20 h-[560px] w-[560px] rounded-full"
    />
  );
}
