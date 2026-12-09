import { useEffect, useState } from 'react';
import { useReducedMotion, type Variants } from 'framer-motion';

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export const DURATION_BASE = 0.72;
export const DURATION_SLOW = 0.85;
export const DURATION_REDUCED_FADE = 0.4;
export const STAGGER_BASE = 0.12;

export const VIEWPORT_REVEAL = {
  once: true,
  amount: 0.12,
  margin: '0px 0px -70px 0px',
} as const;

export const VIEWPORT_FOOTER = {
  once: true,
  amount: 0.08,
} as const;

export function isForceMotionEnabled(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('motion') === 'on') return true;
    return window.localStorage.getItem('forceMotion') === '1';
  } catch {
    return false;
  }
}

function syncForceMotionAttr(forced: boolean): void {
  if (typeof document === 'undefined') return;
  if (forced) {
    document.documentElement.setAttribute('data-force-motion', 'true');
  } else {
    document.documentElement.removeAttribute('data-force-motion');
  }
}

if (typeof window !== 'undefined') {
  syncForceMotionAttr(isForceMotionEnabled());
}

/**
 * Respects OS prefers-reduced-motion unless the dev-only override
 * (?motion=on or localStorage "forceMotion" === "1") is active.
 */
export function useAppReducedMotion(): boolean {
  const osReduced = useReducedMotion();
  const [forced, setForced] = useState<boolean>(() => isForceMotionEnabled());

  useEffect(() => {
    const update = () => {
      const next = isForceMotionEnabled();
      setForced(next);
      syncForceMotionAttr(next);
    };
    update();
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, []);

  if (forced) return false;
  return Boolean(osReduced);
}

export function createStaggerContainer(
  reducedMotion: boolean | null,
  staggerChildren = STAGGER_BASE,
  delayChildren = 0.05
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0.04 : staggerChildren,
        delayChildren: reducedMotion ? 0 : delayChildren,
      },
    },
  };
}

export function createFadeUpVariants(
  reducedMotion: boolean | null,
  distance = 36,
  duration = DURATION_BASE,
  scaleFrom = 0.96
): Variants {
  return {
    hidden: reducedMotion
      ? { opacity: 0, y: 0, scale: 1 }
      : { opacity: 0, y: distance, scale: scaleFrom },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reducedMotion ? DURATION_REDUCED_FADE : duration,
        ease: EASE_PREMIUM,
      },
    },
  };
}

export function createSlideVariants(
  reducedMotion: boolean | null,
  direction: 'left' | 'right' = 'left',
  distance = 36,
  duration = DURATION_BASE
): Variants {
  const offset = direction === 'left' ? -distance : distance;
  return {
    hidden: reducedMotion
      ? { opacity: 0, x: 0, y: 0 }
      : { opacity: 0, x: offset, y: 18 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: reducedMotion ? DURATION_REDUCED_FADE : duration,
        ease: EASE_PREMIUM,
      },
    },
  };
}

export function createMaskedTextVariants(
  reducedMotion: boolean | null,
  duration = 0.78
): Variants {
  return {
    hidden: reducedMotion
      ? { opacity: 0, y: '0%' }
      : { opacity: 0, y: '105%' },
    visible: {
      opacity: 1,
      y: '0%',
      transition: {
        duration: reducedMotion ? DURATION_REDUCED_FADE : duration,
        ease: EASE_PREMIUM,
      },
    },
  };
}

export function createClipRevealVariants(
  reducedMotion: boolean | null,
  direction: 'bottom' | 'left' = 'bottom',
  duration = DURATION_SLOW
): Variants {
  const hiddenClip =
    direction === 'bottom'
      ? 'inset(100% 0% 0% 0%)'
      : 'inset(0% 100% 0% 0%)';

  return {
    hidden: reducedMotion
      ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0, scale: 1 }
      : { clipPath: hiddenClip, opacity: 0.25, scale: 1.04 },
    visible: {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      scale: 1,
      transition: {
        duration: reducedMotion ? DURATION_REDUCED_FADE : duration,
        ease: EASE_PREMIUM,
      },
    },
  };
}
