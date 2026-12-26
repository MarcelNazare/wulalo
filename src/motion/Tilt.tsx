import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

/** Subtle 3D pointer tilt with a light that follows the cursor. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring);
  const glow = useTransform([px, py], ([x, y]: number[]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(43,228,195,.11), transparent 60%)`);

  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.article className={className} style={{ rotateX, rotateY, transformPerspective: 1000 }} onPointerMove={move} onPointerLeave={reset} whileHover="hover" initial="rest" animate="rest">
      <motion.div className="tilt-glow" style={{ background: glow }} aria-hidden />
      {children}
    </motion.article>
  );
}
