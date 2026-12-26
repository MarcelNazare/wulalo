import { useMemo, useState } from 'react';
import { headings } from '../content';
import { CORRIDORS, quote, type CorridorCode } from '../lib/quote';
import { useKeptState } from '../lib/hooks';
import { MaskedHeading } from '../motion/MaskedHeading';
import { CodeBlock } from './CodeBlock';
import { FeeCalculator } from './FeeCalculator';
import '../styles/api.css';

export function ApiShowcase() {
  const [send, setSend] = useKeptState('send', 100);
  const [rawCorridor, setCorridor] = useKeptState<CorridorCode>('corridor', 'ZW');
  const corridor: CorridorCode = rawCorridor in CORRIDORS ? rawCorridor : 'ZW';
  const q = useMemo(() => quote(send, corridor), [send, corridor]);
  const [copied, setCopied] = useState('');

  return (
    <section id="api" className="section">
      <div className="wrap">
        <MaskedHeading lines={headings.api} />
        <p className="section-sub">{headings.apiSub}</p>
        <div className="split">
          <CodeBlock q={q} copied={copied} onCopied={setCopied} />
          <FeeCalculator q={q} corridor={corridor} onCorridor={setCorridor} onSend={setSend} />
        </div>
      </div>
    </section>
  );
}
