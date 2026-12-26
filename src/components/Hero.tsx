import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { hero } from '../content';
import { useSmoothScroll } from '../lib/scroll';
import { Magnetic } from '../motion/Magnetic';
import { MaskedHeading } from '../motion/MaskedHeading';
import { HeroRail } from './HeroRail';
import '../styles/hero.css';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const gridY = useTransform(p, [0, 1], [0, reduced ? 0 : 180]);
  const glowY = useTransform(p, [0, 1], [0, reduced ? 0 : -140]);

  return (
    <section ref={ref} id="top" className="hero">
      <motion.div className="hero-grid" style={{ y: gridY }} aria-hidden />
      <motion.div className="hero-glow" style={{ y: glowY }} aria-hidden />
      <div className="wrap">
        <MaskedHeading as="h1" className="hero-title" lines={hero.lines} />
        <motion.div className="hero-lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
          <div>
            <p>{hero.sub}</p>
            <p className="hero-stage">{hero.stage}</p>
          </div>
          <div className="hero-actions">
            <Magnetic className="btn btn-primary" onClick={() => scrollTo('waitlist')}>Join the waiting list</Magnetic>
            <button type="button" className="btn btn-ghost" onClick={() => scrollTo('api')}>See the draft API</button>
          </div>
        </motion.div>
        <HeroRail />
      </div>
    </section>
  );
}
