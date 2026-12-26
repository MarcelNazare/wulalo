import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { CORRIDOR_LIST, CORRIDORS, FEE_PCT, formatSource, zmw, type CorridorCode, type quote } from '../lib/quote';

const MAX = 1_000_000;
const pct = (n: number) => `${+(n * 100).toFixed(1)}%`;

/** A number that springs to its new value. */
function Rolling({ value, format }: { value: number; format: (n: number) => string }) {
  const spring = useSpring(value, { stiffness: 160, damping: 26 });
  useEffect(() => spring.set(value), [spring, value]);
  const text = useTransform(spring, format);
  return <motion.span>{text}</motion.span>;
}

export function FeeCalculator({
  q,
  corridor,
  onCorridor,
  onSend,
}: {
  q: ReturnType<typeof quote>;
  corridor: CorridorCode;
  onCorridor: (c: CorridorCode) => void;
  onSend: (n: number) => void;
}) {
  const [text, setText] = useState(() => q.send.toLocaleString('en-US'));
  const c = q.corridor;
  const srcFmt = (n: number) => formatSource(n, corridor);

  const pickCorridor = (next: CorridorCode) => {
    const def = CORRIDORS[next].defaultSend;
    onCorridor(next);
    setText(def.toLocaleString('en-US'));
    onSend(def);
  };

  const type = (raw: string) => {
    const [whole, ...rest] = raw.replace(/[^\d.]/g, '').split('.');
    const decimals = rest.length ? '.' + rest.join('').slice(0, 2) : '';
    const value = Math.min(Number((whole || '0') + decimals), MAX);
    setText(value === MAX ? MAX.toLocaleString('en-US') : whole ? Number(whole).toLocaleString('en-US') + decimals : decimals);
    onSend(value);
  };
  const set = (v: number) => {
    setText(v.toLocaleString('en-US'));
    onSend(v);
  };

  return (
    <div className="calc" id="pricing">
      <div className="corridor-tabs" role="tablist" aria-label="Sending market">
        {CORRIDOR_LIST.map((item) => (
          <button
            key={item.code}
            type="button"
            role="tab"
            aria-selected={corridor === item.code}
            onClick={() => pickCorridor(item.code)}
          >
            {item.code} · {item.currency}
          </button>
        ))}
      </div>

      <label htmlFor="send">You send from {c.name}</label>
      <div className="calc-input">
        <span aria-hidden>{c.symbol}</span>
        <input id="send" inputMode="decimal" autoComplete="off" value={text} onChange={(e) => type(e.target.value)} />
        <span aria-hidden>{c.currency}</span>
      </div>
      <input
        type="range"
        className="slider"
        aria-label={`Amount to send in ${c.currency}`}
        min={c.sliderMin}
        max={c.sliderMax}
        step={c.sliderStep}
        value={Math.min(Math.max(q.send, c.sliderMin), c.sliderMax)}
        onChange={(e) => set(Number(e.target.value))}
      />
      <div className="chips">
        {c.chips.map((v) => (
          <button key={v} type="button" aria-pressed={q.send === v} onClick={() => set(v)}>{c.symbol}{v.toLocaleString('en-US')}</button>
        ))}
      </div>

      <dl className="breakdown mono">
        <div className="amber"><dt>Transfer fee ({pct(FEE_PCT)})</dt><dd><Rolling value={q.fee} format={srcFmt} /></dd></div>
        {c.isCma && (
          <div className="cma"><dt>ZAR peg margin (1:1 CMA)</dt><dd>{c.symbol}0.00</dd></div>
        )}
        <div className="amber"><dt>FX margin to ZMW ({pct(c.fxMarginPct)})</dt><dd><Rolling value={q.margin} format={srcFmt} /></dd></div>
        <div>
          <dt>Converted at 1 {c.currency} = {c.rate.toFixed(2)} ZMW</dt>
          <dd><Rolling value={q.converted} format={srcFmt} /></dd>
        </div>
        <div className="total"><dt>Student gets in Zambia</dt><dd><Rolling value={q.receive} format={zmw} /></dd></div>
      </dl>

      <div className="compare">
        <Bar label="Wulalo (planned)" cost={q.send ? (q.fee + q.margin) / q.send : 0} maxCost={c.typicalCostPct} value={q.fee + q.margin} format={srcFmt} tone="teal" />
        <Bar label={`Typical transfer today (${pct(c.typicalCostPct)})`} cost={q.send ? c.typicalCostPct : 0} maxCost={c.typicalCostPct} value={q.typicalCost} format={srcFmt} tone="dim" />
        <p>
          <strong><Rolling value={q.extra} format={zmw} /></strong> more lands in Zambia.
        </p>
        <small>{c.comparisonNote}</small>
      </div>
    </div>
  );
}

function Bar({ label, cost, maxCost, value, format, tone }: { label: string; cost: number; maxCost: number; value: number; format: (n: number) => string; tone: string }) {
  return (
    <div className="bar">
      <span>{label}</span>
      <span className="mono"><Rolling value={value} format={format} /></span>
      <div className="bar-track">
        <motion.div className={`bar-fill ${tone}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: Math.min(cost / maxCost, 1) }} viewport={{ once: false }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
    </div>
  );
}
