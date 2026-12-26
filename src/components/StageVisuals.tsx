import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { stages, destinations } from '../content';
import { amount, quote, usd, zmw } from '../lib/quote';

const q = quote(100, 'ZW');

function Rows({ active, rows }: { active: boolean; rows: { key: string; left: ReactNode; right: ReactNode; tone?: string }[] }) {
  return (
    <div className="rows mono">
      {rows.map((r, i) => (
        <motion.div key={r.key} className={`row ${r.tone ?? ''}`} initial={false} animate={{ opacity: active ? 1 : 0.6, x: active ? 0 : 14 }} transition={{ delay: active ? 0.12 * i : 0 }}>
          <span>{r.left}</span>
          <span>{r.right}</span>
        </motion.div>
      ))}
    </div>
  );
}

const Tick = ({ active, delay }: { active: boolean; delay: number }) => (
  <svg width="18" height="14" viewBox="0 0 18 14" aria-label="passed">
    <motion.path d="M2 7 L7 12 L16 2" fill="none" stroke="var(--teal)" strokeWidth="2.4" initial={false} animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }} transition={{ delay: active ? delay : 0, duration: 0.4 }} />
  </svg>
);

export function StageVisual({ id, active }: { id: (typeof stages)[number]['id']; active: boolean }) {
  switch (id) {
    case 'collection':
      return <Rows active={active} rows={[
        { key: 'b', left: 'EcoCash (USD)', right: usd(q.send), tone: 'hi' },
        { key: 'c', left: 'InnBucks / OneMoney', right: 'also accepted' },
        { key: 'w', left: 'Card / Bank', right: 'also accepted' },
      ]} />;
    case 'fx':
      return <Rows active={active} rows={[
        { key: 'f', left: 'Transfer fee', right: usd(q.fee), tone: 'amber' },
        { key: 'm', left: 'FX margin', right: usd(q.margin), tone: 'amber' },
        { key: 'r', left: `Converted at 1 USD = ${q.corridor.rate.toFixed(2)}`, right: usd(q.converted) },
        { key: 'g', left: 'Recipient gets', right: zmw(q.receive), tone: 'hi' },
      ]} />;
    case 'compliance':
      return <Rows active={active} rows={['Identity, verified tier', 'AML monitoring rules', 'Sanctions lists'].map((c, i) => (
        { key: c, left: c, right: <Tick active={active} delay={0.25 + i * 0.25} /> }
      ))} />;
    case 'disbursement':
      return <Rows active={active} rows={destinations.map((d, i) => (
        { key: d, left: d, right: i === 0 ? `${zmw(q.receive)} sent` : 'available', tone: i === 0 ? 'hi' : '' }
      ))} />;
    case 'reconciliation':
      return <Rows active={active} rows={[
        { key: 'd', left: 'Debit customer', right: amount(q.send), tone: 'hi' },
        { key: 'f', left: 'Credit fees', right: amount(q.fee) },
        { key: 'm', left: 'Credit FX margin', right: amount(q.margin) },
        { key: 's', left: 'Credit settlement', right: amount(q.converted) },
      ]} />;
    case 'disputes':
      return <Rows active={active} rows={[
        { key: '1', left: 'Raised', right: 'case opened' },
        { key: '2', left: 'Under review', right: 'due date shown' },
        { key: '3', left: 'Outcome', right: 'resolved or reversed', tone: 'hi' },
      ]} />;
  }
}
