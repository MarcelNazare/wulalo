import { useEffect, useState, useSyncExternalStore } from 'react';

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type Hot = { snapshot?: (fn: () => unknown) => void; data?: Record<string, unknown> };
const hot = () => (window as unknown as { claude?: { hot?: Hot } }).claude?.hot;
const store: Record<string, unknown> = {};

/** useState that survives a hot reload of the hosted preview. A no-op elsewhere. */
export function useKeptState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => (hot()?.data?.[key] as T | undefined) ?? initial);
  useEffect(() => {
    store[key] = value;
    hot()?.snapshot?.(() => ({ ...store }));
  }, [key, value]);
  return [value, setValue] as const;
}
