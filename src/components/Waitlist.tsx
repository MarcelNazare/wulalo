import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { waitlist } from '../content';
import { useKeptState } from '../lib/hooks';
import { isEmail, submitForm } from '../lib/submit';
import { Magnetic } from '../motion/Magnetic';
import { MaskedHeading } from '../motion/MaskedHeading';
import '../styles/waitlist.css';

/** Set VITE_WAITLIST_ENDPOINT to a URL that accepts a JSON POST. Without it, nothing is saved. */
const ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined;
type State = 'editing' | 'sending' | 'sent' | 'preview' | 'failed';

export function Waitlist() {
  const [fields, setFields] = useKeptState('waitlist', { email: '', role: waitlist.roles[0], route: waitlist.routes[0] });
  const [error, setError] = useState('');
  const [state, setState] = useState<State>('editing');
  const done = state === 'sent' || state === 'preview';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isEmail(fields.email)) {
      setError('Enter an email address like you@example.com.');
      document.getElementById('w-email')?.focus();
      return;
    }
    setError('');
    setState('sending');
    setState(await submitForm(ENDPOINT, { ...fields, email: fields.email.trim() }));
  };

  const select = (key: 'role' | 'route', label: string, options: string[]) => (
    <div className="field">
      <label htmlFor={`w-${key}`}>{label}</label>
      <select id={`w-${key}`} value={fields[key]} onChange={(e) => setFields({ ...fields, [key]: e.target.value })}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <section id="waitlist" className="section">
      <div className="wrap waitlist">
        <div>
          <MaskedHeading lines={waitlist.lines} />
          <p className="section-sub">{waitlist.sub}</p>
        </div>

        {/* The form stays in place under the confirmation, so the card never changes height. */}
        <div className="waitlist-card">
          <form onSubmit={submit} noValidate inert={done} className={done ? 'gone' : ''}>
            <div className="field">
              <label htmlFor="w-email">Email</label>
              <input id="w-email" type="email" autoComplete="email" value={fields.email} aria-invalid={!!error} aria-describedby="w-message" onChange={(e) => setFields({ ...fields, email: e.target.value })} />
            </div>
            <div className="waitlist-pair">
              {select('role', 'You are a', waitlist.roles)}
              {select('route', 'Route you need', waitlist.routes)}
            </div>
            <p id="w-message" className="error waitlist-message" role="alert">
              {error || (state === 'failed' ? 'That did not go through. Check your connection and try again.' : '')}
            </p>
            <Magnetic type="submit" className="btn btn-primary">{state === 'sending' ? 'Joining' : 'Join the waiting list'}</Magnetic>
            <small>{waitlist.consent}</small>
          </form>

          <AnimatePresence>
            {done && (
              <motion.div className="waitlist-done" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <svg width="56" height="56" viewBox="0 0 28 28" aria-hidden>
                  <motion.circle cx="14" cy="14" r="13" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
                  <motion.path d="M8 14.5 L12.5 19 L20.5 10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.3 }} />
                </svg>
                <h3>{state === 'sent' ? 'You are on the list' : 'Your details are valid'}</h3>
                <p>{state === 'sent' ? `We will email ${fields.email.trim()} when your route opens.` : 'This preview is not connected to a server yet, so you have not been added.'}</p>
                <button type="button" className="btn btn-ghost" onClick={() => { setState('editing'); setFields({ ...fields, email: '' }); }}>Add another email</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
