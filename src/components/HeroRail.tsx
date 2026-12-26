import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';
import { destinations, railNodes, sources } from '../content';
import { useMediaQuery } from '../lib/hooks';
import { quote, usd, zmw } from '../lib/quote';

type Pt = [number, number];
type Layout = { w: number; h: number; vertical: boolean; src: Pt[]; nodes: Pt[]; dst: Pt[] };

const WIDE: Layout = {
  w: 1200, h: 340, vertical: false,
  src: [[84, 76], [84, 166], [84, 256]],
  nodes: [[316, 166], [530, 166], [744, 166], [928, 166]],
  dst: [[1104, 44], [1104, 126], [1104, 208], [1104, 290]],
};
const TALL: Layout = {
  w: 360, h: 640, vertical: true,
  src: [[64, 44], [180, 44], [296, 44]],
  nodes: [[180, 160], [180, 272], [180, 384], [180, 496]],
  dst: [[46, 594], [135, 594], [225, 594], [314, 594]],
};

function curve([x1, y1]: Pt, [x2, y2]: Pt, vertical: boolean) {
  if (vertical) {
    const my = (y1 + y2) / 2;
    return `C ${x1},${my} ${x2},${my} ${x2},${y2}`;
  }
  const mx = (x1 + x2) / 2;
  return `C ${mx},${y1} ${mx},${y2} ${x2},${y2}`;
}

/** Seconds spent travelling each leg: source, collect→FX, FX→screen, screen→payout, destination. */
const LEGS = [1.1, 0.9, 0.9, 0.8, 1.1];
const HOLD = 0.45;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export function HeroRail() {
  const narrow = useMediaQuery('(max-width: 760px)');
  const L = narrow ? TALL : WIDE;
  const reduced = useReducedMotion();
  const q = quote(100, 'ZW');

  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { amount: 0.15 });
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const packetRef = useRef<SVGGElement>(null);
  const clock = useRef(0);

  const [route, setRoute] = useState({ s: 0, d: 0 });
  const [leg, setLeg] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [chosenDest, setChosenDest] = useState<number | null>(null);

  const full = useMemo(() => {
    const [s, n, d] = [L.src[route.s], L.nodes, L.dst[route.d]];
    return `M ${s} ${curve(s, n[0], L.vertical)} L ${n[1]} L ${n[2]} L ${n[3]} ${curve(n[3], d, L.vertical)}`;
  }, [L, route]);

  // Distance along the path where each leg begins and ends.
  const marks = useRef<number[]>([]);
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tmp.setAttribute('d', `M ${L.src[route.s]} ${curve(L.src[route.s], L.nodes[0], L.vertical)}`);
    const gap = (i: number) => Math.hypot(L.nodes[i + 1][0] - L.nodes[i][0], L.nodes[i + 1][1] - L.nodes[i][1]);
    const a = tmp.getTotalLength();
    marks.current = [0, a, a + gap(0), a + gap(0) + gap(1), a + gap(0) + gap(1) + gap(2), path.getTotalLength()];
  }, [full, L, route.s]);

  const place = (len: number) => {
    const path = pathRef.current;
    if (!path || !packetRef.current || !trailRef.current) return;
    const pt = path.getPointAtLength(len);
    packetRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    trailRef.current.style.strokeDashoffset = `${90 - len}`;
  };

  // Reduced motion: show a finished transfer, standing still.
  useEffect(() => {
    if (!reduced) return;
    setLeg(4);
    const id = requestAnimationFrame(() => place(marks.current[4]));
    return () => cancelAnimationFrame(id);
  }, [reduced, full]);

  useAnimationFrame((_, delta) => {
    if (reduced || !inView || marks.current.length === 0) return;
    clock.current += Math.min(delta, 50) / 1000;
    let t = clock.current;
    for (let i = 0; i < LEGS.length; i++) {
      if (t < LEGS[i] + HOLD) {
        const k = ease(Math.min(t / LEGS[i], 1));
        place(marks.current[i] + (marks.current[i + 1] - marks.current[i]) * k);
        setLeg(i);
        return;
      }
      t -= LEGS[i] + HOLD;
    }
    clock.current = 0;
    setLeg(0);
    setRoute((r) => ({ s: (r.s + 1) % sources.length, d: chosenDest ?? (r.d + 1) % destinations.length }));
  });

  const converted = leg >= 2;
  const paid = leg === 4;
  const label = converted ? zmw(q.receive) : usd(q.send);
  const tone = paid ? 'var(--teal)' : converted ? 'var(--amber)' : 'var(--text)';
  const live = Math.min(leg, 3);
  const shown = picked ?? live;

  const draw = (d: string, i: number, key: string, on: boolean) => (
    <motion.path
      key={`${L.w}-${key}`} d={d} fill="none" className={on ? 'rail rail-on' : 'rail'}
      initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
      transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease: 'easeInOut' }}
    />
  );

  return (
    <div className="instrument" ref={wrapRef}>
      <div className="instrument-head mono">
        <span>Example transfer to {destinations[route.d]}</span>
        <span className="rate">Example rate: 1 USD = {q.corridor.rate.toFixed(2)} ZMW</span>
      </div>

      <svg viewBox={`0 0 ${L.w} ${L.h}`} className={L.vertical ? 'rail-svg tall' : 'rail-svg'} role="group" aria-label="Money flow: collect, convert, screen, pay out">
        {L.src.map((s, i) => draw(`M ${s} ${curve(s, L.nodes[0], L.vertical)}`, i, `s${i}`, i === route.s))}
        {draw(`M ${L.nodes[0]} L ${L.nodes[3]}`, 3, 'trunk', true)}
        {L.dst.map((d, i) => draw(`M ${L.nodes[3]} ${curve(L.nodes[3], d, L.vertical)}`, 4 + i, `d${i}`, i === route.d))}
        <path ref={pathRef} d={full} fill="none" stroke="none" />
        <path ref={trailRef} d={full} fill="none" className="trail" style={{ stroke: tone, strokeDasharray: '90 4000', strokeDashoffset: 90 }} />

        {sources.map((name, i) => (
          <g key={name} transform={`translate(${L.src[i]})`} className={i === route.s ? 'end end-on' : 'end'}>
            <rect x={L.vertical ? -46 : -62} y="-18" width={L.vertical ? 92 : 108} height="36" rx="18" />
            <text x={L.vertical ? 0 : -8} textAnchor="middle" dy="4.5">{name}</text>
          </g>
        ))}

        {railNodes.map((node, i) => {
          const [x, y] = L.nodes[i];
          const active = shown === i;
          return (
            <g
              key={node.id} transform={`translate(${x} ${y})`} className={`node node-${node.id}${active ? ' node-on' : ''}`}
              tabIndex={0} role="button" aria-label={`${node.name}: ${node.text}`}
              onPointerEnter={() => setPicked(i)} onPointerLeave={() => setPicked(null)}
              onFocus={() => setPicked(i)} onBlur={() => setPicked(null)} onClick={() => setPicked(i)}
            >
              <circle r="34" className="node-hit" />
              <circle r={active ? 23 : 18} className="node-ring" />
              <circle r="5" className="node-core" />
              {L.vertical ? <text x="40" dy="5">{node.name}</text> : <text y="56" textAnchor="middle">{node.name}</text>}
            </g>
          );
        })}

        {destinations.map((name, i) => (
          <g
            key={name} transform={`translate(${L.dst[i]})`} className={i === route.d ? 'end end-on' : 'end'}
            tabIndex={0} role="button" aria-pressed={chosenDest === i} aria-label={`Send the example transfer to ${name}`}
            onClick={() => { setChosenDest(i); setRoute((r) => ({ ...r, d: i })); clock.current = 0; setLeg(0); }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }}
          >
            <rect x={L.vertical ? -43 : -68} y="-20" width={L.vertical ? 86 : 144} height="40" rx="20" />
            <text x={L.vertical ? 0 : 4} textAnchor="middle" dy="4.5">{name}</text>
          </g>
        ))}

        <g ref={packetRef} transform={`translate(${L.src[0]})`} className="packet" style={{ color: tone }} aria-hidden>
          <circle r="14" className="packet-halo" />
          <circle r="6" fill="currentColor" />
          <g transform={L.vertical ? 'translate(-86 0)' : 'translate(0 -46)'}>
            <rect x="-64" y="-16" width="128" height="32" rx="8" className="packet-tag" />
            <text textAnchor="middle" dy="5" fill="currentColor">{label}</text>
          </g>
        </g>
      </svg>

      <div className="readout">
        {railNodes.map((node, i) => (
          <div key={node.id} className={i === shown ? 'readout-item on' : 'readout-item'} aria-hidden={i !== shown}>
            <strong>{node.name}</strong>
            <p>{node.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
