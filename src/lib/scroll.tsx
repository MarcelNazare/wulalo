import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'motion/react';

type ScrollApi = { scrollTo: (id: string) => void; lock: (locked: boolean) => void };
const Ctx = createContext<ScrollApi>({ scrollTo: () => {}, lock: () => {} });
export const useSmoothScroll = () => useContext(Ctx);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.11 });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: -64 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64 });
  }, []);

  const lock = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
  }, []);

  const api = useMemo(() => ({ scrollTo, lock }), [scrollTo, lock]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
