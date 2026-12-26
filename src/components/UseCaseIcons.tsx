import { motion, type Variants } from 'motion/react';
import type { useCases } from '../content';

const draw: Variants = {
  rest: { pathLength: 1 },
  hover: (i: number) => ({ pathLength: [0, 1], transition: { duration: 0.7, delay: i * 0.12 } }),
};
const ride = (x: number[], y: number[]): Variants => ({
  rest: { x: x[0], y: y[0] },
  hover: { x, y, transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } },
});

const icons: Record<(typeof useCases)[number]['id'], { lines: string[]; dot: Variants }> = {
  // A school building with a payment arriving at its door.
  schools: { lines: ['M8 34 L48 12 L88 34', 'M18 34 V66 H78 V34', 'M40 66 V50 H56 V66', 'M48 12 V3 H60 V9 H48'], dot: ride([4, 48, 48], [66, 66, 56]) },
  // One batch fanning out to three phones.
  payroll: { lines: ['M8 28 H26 V48 H8 Z', 'M26 38 H42 C54 38 50 14 66 14', 'M42 38 H66', 'M42 38 C54 38 50 62 66 62', 'M68 6 H82 V22 H68 Z', 'M68 30 H82 V46 H68 Z', 'M68 54 H82 V70 H68 Z'], dot: ride([17, 42, 66], [38, 38, 38]) },
  // A marketplace splitting one sale and sending a refund back.
  market: { lines: ['M14 28 L20 10 H76 L82 28 Z', 'M20 28 V66 H76 V28', 'M32 44 H62 L55 37', 'M64 54 H34 L41 61'], dot: ride([32, 62, 62, 34], [44, 44, 54, 54]) },
};

export function UseCaseIcon({ id }: { id: (typeof useCases)[number]['id'] }) {
  const { lines, dot } = icons[id];
  return (
    <svg viewBox="0 0 96 76" className="case-icon" aria-hidden>
      {lines.map((d, i) => <motion.path key={d} d={d} variants={draw} custom={i} />)}
      <motion.circle r="4" variants={dot} />
    </svg>
  );
}
