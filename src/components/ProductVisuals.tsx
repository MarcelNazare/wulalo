import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { quote, zmw } from '../lib/quote';

const clients = ['Schools', 'Employers', 'Fintechs', 'E-commerce'];
const outs = ['MTN MoMo', 'Airtel Money', 'Zamtel', 'Bank'];

export function ConnectVisual() {
  const y = (i: number) => 50 + i * 90;
  return (
    <svg viewBox="0 0 520 380" className="connect-svg" role="img" aria-label="Schools, employers, fintechs and e-commerce platforms connect through one API to mobile wallets and banks">
      {[0, 1, 2, 3].map((i) => {
        const inbound = `M 128 ${y(i)} C 190 ${y(i)} 180 185 232 185`;
        const outbound = `M 288 185 C 340 185 330 ${y(i)} 392 ${y(i)}`;
        return (
          <g key={i}>
            {[inbound, outbound].map((d, j) => (
              <g key={d}>
                <motion.path d={d} className="rail" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.1 + j * 0.4 }} />
                <path d={d} className="flow" fill="none" pathLength={100} style={{ animationDelay: `${i * 0.55 + j * 1.1}s` }} />
              </g>
            ))}
            <g className="end end-on">
              <rect x="6" y={y(i) - 19} width="122" height="38" rx="19" />
              <text x="67" y={y(i) + 4.5} textAnchor="middle">{clients[i]}</text>
              <rect x="392" y={y(i) - 19} width="122" height="38" rx="19" />
              <text x="453" y={y(i) + 4.5} textAnchor="middle">{outs[i]}</text>
            </g>
          </g>
        );
      })}
      <rect x="222" y="151" width="76" height="68" rx="16" className="api-core" />
      <text x="260" y="191" textAnchor="middle" className="api-core-text">API</text>
    </svg>
  );
}

const categories = ['Tuition', 'Food', 'Data', 'Transport'];
const start = quote(100, 'ZW').receive;

export function WalletVisual() {
  const [balance, setBalance] = useState(start);
  const [on, setOn] = useState<Record<string, boolean>>({ Tuition: true, Food: true, Data: true, Transport: false });
  const [note, setNote] = useState('Received from Zimbabwe');

  const move = (to: string) => {
    if (balance < 500) {
      setBalance(start);
      setNote('Demo balance restored');
      return;
    }
    setBalance((b) => Math.round((b - 500) * 100) / 100);
    setNote(`K500.00 moved to ${to}`);
  };

  return (
    <div className="wallet">
      <span className="muted">Example balance</span>
      <div className="balance mono">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={balance} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }}>{zmw(balance)}</motion.span>
        </AnimatePresence>
      </div>
      <p className="note" aria-live="polite">{note}</p>
      <div className="moves">
        <button type="button" onClick={() => move('MTN MoMo')}>Move K500 to MTN</button>
        <button type="button" onClick={() => move('Airtel Money')}>Move K500 to Airtel</button>
      </div>
      <fieldset>
        <legend>Spend controls</legend>
        {categories.map((c) => (
          <button key={c} type="button" role="switch" aria-checked={on[c]} className="toggle" onClick={() => setOn({ ...on, [c]: !on[c] })}>
            {c}
            <span className="track"><motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className="knob" /></span>
          </button>
        ))}
      </fieldset>
    </div>
  );
}
