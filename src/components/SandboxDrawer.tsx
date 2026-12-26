import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useKeptState } from '../lib/hooks';
import { useSmoothScroll } from '../lib/scroll';
import { isEmail, submitForm } from '../lib/submit';
import '../styles/drawer.css';

/** Set VITE_SANDBOX_ENDPOINT to a URL that accepts a JSON POST. Without it, nothing is sent. */
const ENDPOINT = import.meta.env.VITE_SANDBOX_ENDPOINT as string | undefined;
const empty = { name: '', email: '', org: '', type: 'Developer or fintech', building: '' };
type Fields = typeof empty;
type State = 'editing' | 'sending' | 'sent' | 'preview' | 'failed';

export function SandboxDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [fields, setFields] = useKeptState<Fields>('request', empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [state, setState] = useState<State>('editing');
  const panel = useRef<HTMLDivElement>(null);
  const { lock } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    setState('editing');
    const opener = document.activeElement as HTMLElement | null;
    lock(true);
    const timer = setTimeout(() => panel.current?.querySelector<HTMLElement>('input')?.focus(), 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('button, input, select, textarea')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', key);
      lock(false);
      opener?.focus();
    };
    // onClose is recreated on each render; re-running would steal focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lock]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Fields> = {};
    if (!fields.name.trim()) next.name = 'Enter your name.';
    if (!isEmail(fields.email)) next.email = 'Enter an email address like you@company.com.';
    if (!fields.org.trim()) next.org = 'Enter your organisation or project name.';
    setErrors(next);
    const firstBad = Object.keys(next)[0];
    if (firstBad) return document.getElementById(`f-${firstBad}`)?.focus();
    setState('sending');
    const result = await submitForm(ENDPOINT, fields);
    setState(result);
    if (result === 'sent') setFields(empty);
  };

  const field = (key: 'name' | 'email' | 'org', label: string, type = 'text', autoComplete?: string) => (
    <div className="field">
      <label htmlFor={`f-${key}`}>{label}</label>
      <input id={`f-${key}`} type={type} autoComplete={autoComplete} value={fields[key]} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `e-${key}` : undefined} onChange={(e) => setFields({ ...fields, [key]: e.target.value })} />
      {errors[key] && <span id={`e-${key}`} className="error">{errors[key]}</span>}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div ref={panel} className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" data-lenis-prevent initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
            <div className="drawer-head">
              <h2 id="drawer-title">Request early access</h2>
              <button type="button" onClick={onClose}>Close</button>
            </div>
            {state === 'sent' || state === 'preview' ? (
              <div className="done" role="status">
                <h3>{state === 'sent' ? 'Request sent' : 'Your form is complete'}</h3>
                <p>{state === 'sent' ? `We will reply to the email address you gave.` : 'This preview is not connected to a server yet, so nothing was sent.'}</p>
                <button type="button" className="btn btn-ghost" onClick={onClose}>Back to the page</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <p className="drawer-note">There is no sandbox or API key yet. Tell us what you want to build and help shape it.</p>
                {field('name', 'Your name', 'text', 'name')}
                {field('email', 'Work email', 'email', 'email')}
                {field('org', 'Organisation or project', 'text', 'organization')}
                <div className="field">
                  <label htmlFor="f-type">You are a</label>
                  <select id="f-type" value={fields.type} onChange={(e) => setFields({ ...fields, type: e.target.value })}>
                    {['Developer or fintech', 'School or university', 'Employer', 'Marketplace or online store'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-building">What are you building? (optional)</label>
                  <textarea id="f-building" rows={3} value={fields.building} onChange={(e) => setFields({ ...fields, building: e.target.value })} />
                </div>
                {state === 'failed' && <p className="error" role="alert">The request did not go through. Check your connection and send it again.</p>}
                <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Request access'}</button>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
