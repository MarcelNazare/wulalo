import { motion, useReducedMotion } from 'motion/react';
import { useScrollSkew } from './useScrollSkew';

const line = {
  hidden: { y: '105%', clipPath: 'inset(0 0 100% 0)' },
  shown: (i: number) => ({
    y: '0%',
    clipPath: 'inset(-10% -5% -20% -5%)',
    transition: { duration: 0.9, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

type Props = { lines: string[]; as?: 'h1' | 'h2'; className?: string; id?: string };

/** Line-by-line masked reveal, with a slight skew that follows scroll speed. */
export function MaskedHeading({ lines, as = 'h2', className = '', id }: Props) {
  const reduced = useReducedMotion();
  const skewY = useScrollSkew();
  const Tag = as === 'h1' ? motion.h1 : motion.h2;
  return (
    // The parent is observed, not the lines: a fully clipped child never intersects.
    <Tag id={id} className={`display ${className}`} style={{ skewY }} initial={reduced ? 'shown' : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {lines.map((text, i) => (
        <span className="mask" key={text}>
          <motion.span className="mask-line" variants={line} custom={i}>
            {text}{' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
