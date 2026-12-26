import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { headings, products } from '../content';
import { useSmoothScroll } from '../lib/scroll';
import { MaskedHeading } from '../motion/MaskedHeading';
import { ConnectVisual, WalletVisual } from './ProductVisuals';
import '../styles/products.css';

export type Product = keyof typeof products;
const keys = Object.keys(products) as Product[];

export function ProductSwitcher({ product, onChange }: { product: Product; onChange: (p: Product) => void }) {
  const { scrollTo } = useSmoothScroll();
  const [dir, setDir] = useState(1);
  const select = (p: Product) => {
    setDir(p === 'wallet' ? 1 : -1);
    onChange(p);
  };

  return (
    <section id="products" className="section">
      <div className="wrap">
        <div className="products-top">
          <MaskedHeading lines={headings.products} />
          <div className="switch" role="tablist" aria-label="Choose a product">
            {keys.map((k) => (
              <button
                key={k} id={`tab-${k}`} type="button" role="tab" aria-selected={product === k} aria-controls="product-panel"
                tabIndex={product === k ? 0 : -1}
                onClick={() => select(k)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                  const next = k === 'connect' ? 'wallet' : 'connect';
                  select(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }}
              >
                {product === k && <motion.span layoutId="switch-pill" className="switch-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{products[k].name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Both panels share one grid cell, so the taller one sets the height and nothing jumps. */}
        <div className="panel" id="product-panel" role="tabpanel" aria-labelledby={`tab-${product}`}>
          {keys.map((k) => (
            <div key={`sizer-${k}`} className="panel-sizer" aria-hidden inert>
              <Copy k={k} />
              <div className="visual-box" />
            </div>
          ))}
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.div
              key={product} className="panel-body" custom={dir}
              variants={{ enter: (d: number) => ({ opacity: 0, x: 50 * d }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: -50 * d }) }}
              initial="enter" animate="center" exit="exit" transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <Copy k={product} onCta={() => scrollTo(product === 'connect' ? 'api' : 'pricing')} onJoin={() => scrollTo('waitlist')} />
              <div className="visual-box">{product === 'connect' ? <ConnectVisual /> : <WalletVisual />}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Copy({ k, onCta, onJoin }: { k: Product; onCta?: () => void; onJoin?: () => void }) {
  const p = products[k];
  return (
    <div className="panel-copy">
      <h3>{p.audience}</h3>
      <p className="lead">{p.text}</p>
      <ul>
        {p.points.map((x) => <li key={x}>{x}</li>)}
      </ul>
      <div className="panel-actions">
        {k === 'wallet' && <button type="button" className="btn btn-primary" onClick={onJoin}>Join the waiting list</button>}
        <button type="button" className="btn btn-ghost" onClick={onCta}>{p.cta}</button>
      </div>
    </div>
  );
}
