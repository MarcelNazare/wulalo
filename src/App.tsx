import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SmoothScroll } from './lib/scroll';
import { ScrollProgress } from './motion/ScrollProgress';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { ProductSwitcher, type Product } from './components/ProductSwitcher';
import { Pipeline } from './components/Pipeline';
import { ApiShowcase } from './components/ApiShowcase';
import { Corridors } from './components/Corridors';
import { UseCases } from './components/UseCases';
import { TrustStrip } from './components/TrustStrip';
import { Waitlist } from './components/Waitlist';
import { ClosingCta } from './components/ClosingCta';
import { SandboxDrawer } from './components/SandboxDrawer';

export default function App() {
  const [product, setProduct] = useState<Product>('connect');
  const [drawer, setDrawer] = useState(false);
  const openDrawer = () => setDrawer(true);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollProgress />
        <Nav onProduct={setProduct} onKeys={openDrawer} />
        <main>
          <Hero />
          <Problem />
          <ProductSwitcher product={product} onChange={setProduct} />
          <Pipeline />
          <ApiShowcase />
          <Corridors />
          <UseCases />
          <TrustStrip />
          <Waitlist />
          <ClosingCta onRequest={openDrawer} />
        </main>
        <SandboxDrawer open={drawer} onClose={() => setDrawer(false)} />
      </SmoothScroll>
    </MotionConfig>
  );
}
