import { motion } from 'motion/react';
import { problem } from '../content';
import { MaskedHeading } from '../motion/MaskedHeading';
import '../styles/problem.css';

/** What goes wrong today, set against what Wulalo plans to do about each point. */
export function Problem() {
  return (
    <section id="problem" className="section">
      <div className="wrap">
        <div className="problem-top">
          <MaskedHeading lines={problem.lines} />
          <div className="problem-lead">
            <p>{problem.lead}</p>
            <p>{problem.stat}</p>
            <a href={problem.source.url} target="_blank" rel="noreferrer">{problem.source.label}</a>
          </div>
        </div>

        <div className="problem-cols" aria-hidden>
          <span />
          <span>Today</span>
          <span />
          <span>What we plan</span>
        </div>
        <ul className="problem-list">
          {problem.rows.map((r) => (
            <motion.li key={r.area} initial="off" whileInView="on" viewport={{ once: true, amount: 0.7 }}>
              <h3>{r.area}</h3>
              <p className="today"><span className="sr-only">Today: </span>{r.today}</p>
              <svg viewBox="0 0 80 12" aria-hidden>
                <motion.path d="M2 6 H76 M70 1 L77 6 L70 11" variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }} transition={{ duration: 0.7, delay: 0.15 }} />
              </svg>
              <motion.p className="plan" variants={{ off: { opacity: 0, x: -14 }, on: { opacity: 1, x: 0 } }} transition={{ duration: 0.5, delay: 0.55 }}>
                <span className="sr-only">What we plan: </span>{r.plan}
              </motion.p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
