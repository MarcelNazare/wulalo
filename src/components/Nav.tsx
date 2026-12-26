import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { navLinks, status } from '../content';
import { useSmoothScroll } from '../lib/scroll';
import { Magnetic } from '../motion/Magnetic';
import type { Product } from './ProductSwitcher';
import '../styles/nav.css';

export function Nav({ onProduct, onKeys }: { onProduct: (p: Product) => void; onKeys: () => void }) {
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = (link: (typeof navLinks)[number]) => {
    if (link.product) onProduct(link.product);
    setOpen(false);
    scrollTo(link.target);
  };

  const links = navLinks.map((l) => (
    <button key={l.label} type="button" className="nav-link" onClick={() => go(l)}>
      {l.label}
    </button>
  ));

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <button type="button" className="logo" onClick={() => scrollTo('top')}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
            <path d="M2 6 L7 16 L11 8 L15 16 L20 6" fill="none" stroke="var(--teal)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Wulalo
        </button>
        <span className="pill" title={`${status.corridor} · ${status.state}`}>
          <span className="pulse" aria-hidden />
          <span className="pill-corridor">{status.corridor} ·</span>
          <span>{status.state}</span>
        </span>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <Magnetic className="btn btn-small" onClick={onKeys}>Get early access</Magnetic>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="4" y1="17" x2="20" y2="17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="mobile-pill mono">
              <span className="pulse" aria-hidden />
              <span>{status.corridor} · {status.state}</span>
            </div>
            {links}
            <button type="button" className="btn btn-primary menu-keys" onClick={() => { setOpen(false); onKeys(); }}>Get early access</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
