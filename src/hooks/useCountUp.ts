import { useState, useEffect } from 'react';
import { useAppReducedMotion } from '../utils/motion';

export function useCountUp(
  target: number | undefined,
  inView: boolean,
  decimals = 0,
  durationMs = 1100
): string {
  const prefersReducedMotion = useAppReducedMotion();
  const [display, setDisplay] = useState<string>(() =>
    target !== undefined ? target.toFixed(decimals) : ''
  );

  useEffect(() => {
    if (target === undefined) return;
    if (prefersReducedMotion || !inView) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(current.toFixed(decimals));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, inView, decimals, durationMs, prefersReducedMotion]);

  return display;
}
