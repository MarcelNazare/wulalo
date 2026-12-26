import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { headings, stages } from '../content';
import { useMediaQuery } from '../lib/hooks';
import { MaskedHeading } from '../motion/MaskedHeading';
import { StageVisual } from './StageVisuals';
import '../styles/pipeline.css';

export function Pipeline() {
  const roomy = useMediaQuery('(min-width: 900px) and (min-height: 640px)');
  const reduced = useReducedMotion();
  return roomy && !reduced ? <Pinned /> : <Stacked />;
}

const Heading = () => <MaskedHeading lines={headings.core} />;

function Pinned() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [travel, setTravel] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, restDelta: 0.0005 });
  const x = useTransform(progress, (p) => -p * travel);
  const dot = useTransform(progress, (p) => `${p * 100}%`);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.round(p * (stages.length - 1))));

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current && viewport.current) setTravel(track.current.scrollWidth - viewport.current.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport.current!);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={section} id="core" className="pipeline-pinned" style={{ height: `${stages.length * 62}vh` }}>
      <div className="pipeline-sticky">
        <div className="wrap pipeline-head">
          <Heading />
          <p className="record mono">
            example transfer
            <span className="record-state">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={active} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>
                  {stages[active].record}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>
        </div>

        <div ref={viewport} className="wrap pipeline-viewport">
          <motion.ol ref={track} className="pipeline-track" style={{ x }}>
            {stages.map((s, i) => (
              <li key={s.id} className={i === active ? 'stage on' : 'stage'}>
                <Card index={i} active={i === active} />
              </li>
            ))}
          </motion.ol>
        </div>

        <div className="wrap">
          <div className="pipeline-rail">
            <svg preserveAspectRatio="none" viewBox="0 0 1000 2" aria-hidden>
              <line x1="0" y1="1" x2="1000" y2="1" className="rail" />
              <motion.path d="M0 1 H1000" className="rail-live" style={{ pathLength: progress }} />
            </svg>
            <motion.span className="rail-dot" style={{ left: dot }} aria-hidden />
            {stages.map((s, i) => (
              <span key={s.id} className={i <= active ? 'station passed' : 'station'} style={{ left: `${(i / (stages.length - 1)) * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stacked() {
  return (
    <section id="core" className="section">
      <div className="wrap">
        <Heading />
        <ol className="pipeline-stack">
          {stages.map((s, i) => (
            <StackedStage key={s.id} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StackedStage({ index }: { index: number }) {
  const [seen, setSeen] = useState(false);
  return (
    <motion.li className={seen ? 'stage on' : 'stage'} onViewportEnter={() => setSeen(true)} viewport={{ amount: 0.45 }}>
      <Card index={index} active={seen} />
    </motion.li>
  );
}

function Card({ index, active }: { index: number; active: boolean }) {
  const s = stages[index];
  return (
    <>
      <h3>
        <span className="step mono">{index + 1}</span>
        {s.name}
      </h3>
      <p>{s.text}</p>
      <StageVisual id={s.id} active={active} />
    </>
  );
}
