import { motion } from 'motion/react';
import { headings, protections } from '../content';
import { MaskedHeading } from '../motion/MaskedHeading';

export function TrustStrip() {
  return (
    <section id="trust" className="section trust">
      <div className="wrap trust-grid">
        <MaskedHeading lines={headings.trust} />
        <ul className="checks">
          {protections.map((p) => (
            <motion.li key={p.title} initial="off" whileInView="on" viewport={{ once: true, amount: 0.8 }}>
              <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
                <motion.circle cx="14" cy="14" r="13" variants={{ off: { pathLength: 0 }, on: { pathLength: 1 } }} transition={{ duration: 0.6 }} />
                <motion.path d="M8 14.5 L12.5 19 L20.5 10" variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }} transition={{ delay: 0.45, duration: 0.35 }} />
              </svg>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
