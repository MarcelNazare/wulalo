import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import type { quote } from '../lib/quote';
import { snippets, tabs, type Tab } from './snippets';

/** Minimal highlighter: comments, keys, strings, HTTP verbs. */
function highlight(line: string) {
  const parts = line.split(/(\/\/.*$|"[^"]*"\s*:|"[^"]*"|\b(?:POST|GET)\b)/g);
  return parts.map((p, i) => {
    const cls = p.startsWith('//') ? 't-com' : /^"[^"]*"\s*:$/.test(p) ? 't-key' : p.startsWith('"') ? 't-str' : p === 'POST' || p === 'GET' ? 't-verb' : undefined;
    return cls ? <span key={i} className={cls}>{p}</span> : p;
  });
}

type Props = { q: ReturnType<typeof quote>; copied: string; onCopied: (s: string) => void };

export function CodeBlock({ q, copied, onCopied }: Props) {
  const [tab, setTab] = useState<Tab>('Create Transfer');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippets[tab](q));
      onCopied('Copied');
    } catch {
      onCopied('Select the text to copy');
    }
    setTimeout(() => onCopied(''), 1800);
  };

  return (
    <div className="code" ref={ref}>
      <div className="code-tabs" role="tablist" aria-label="API examples">
        {tabs.map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t}
            {tab === t && <motion.span layoutId="code-underline" className="underline" />}
          </button>
        ))}
      </div>
      {/* All snippets stay mounted in one cell: height never changes between tabs. */}
      <div className="code-body">
        {tabs.map((t) => (
          <pre key={t} className={t === tab ? 'on' : ''} aria-hidden={t !== tab} tabIndex={t === tab ? 0 : -1} data-lenis-prevent-horizontal>
            <code>
              {snippets[t](q).split('\n').map((line, i) => (
                <motion.span
                  key={i} className="code-line"
                  initial={false}
                  animate={reduced || (inView && t === tab) ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 } : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                  transition={t === tab ? { delay: i * 0.035, duration: 0.3, ease: 'linear' } : { duration: 0 }}
                >
                  {highlight(line) }
                  {'\n'}
                </motion.span>
              ))}
            </code>
          </pre>
        ))}
      </div>
      <div className="code-foot">
        <span>Draft design, aiming for ISO 20022. Not yet available.</span>
        <button type="button" onClick={copy}>{copied || 'Copy code'}</button>
      </div>
    </div>
  );
}
