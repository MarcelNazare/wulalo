import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { disclaimer, headings } from '../content';
import { Magnetic } from '../motion/Magnetic';
import { MaskedHeading } from '../motion/MaskedHeading';

export function ClosingCta({ onRequest }: { onRequest: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const y = useTransform(progress, [0, 1], [reduced ? 0 : 90, 0]);

  return (
    <section ref={ref} className="closing">
      <motion.svg className="closing-rails" viewBox="0 0 1200 300" preserveAspectRatio="none" style={{ y }} aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.path key={i} d={`M0 ${60 + i * 90} C 300 ${60 + i * 90} 400 150 600 150 S 900 ${240 - i * 90} 1200 ${240 - i * 90}`} style={{ pathLength: reduced ? 1 : progress }} />
        ))}
      </motion.svg>
      <div className="wrap closing-body">
        <MaskedHeading className="closing-title" lines={headings.closing} />
        <p className="closing-sub">{headings.closingSub}</p>
        <Magnetic className="btn btn-primary btn-large" onClick={onRequest}>Request early access</Magnetic>
      </div>
      <footer className="wrap footer">
        <span>Wulalo</span>
        <small>{disclaimer}</small>
      </footer>
    </section>
  );
}
