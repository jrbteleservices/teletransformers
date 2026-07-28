import { useEffect, useState } from 'react';

export default function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(!!media.matches);
    const listener = () => setPrefersReducedMotion(!!media.matches);
    try {
      media.addEventListener('change', listener);
    } catch {
      media.addListener(listener);
    }
    return () => {
      try {
        media.removeEventListener('change', listener);
      } catch {
        media.removeListener(listener);
      }
    };
  }, []);

  return prefersReducedMotion;
}
