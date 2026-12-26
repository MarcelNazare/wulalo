import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; onClick?: () => void; strength?: number; type?: 'button' | 'submit' };

export function Magnetic({ children, className, onClick, strength = 0.28, type = 'button' }: Props) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button type={type} className={className} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset} onClick={onClick} whileTap={{ scale: 0.96 }}>
      {children}
    </motion.button>
  );
}
