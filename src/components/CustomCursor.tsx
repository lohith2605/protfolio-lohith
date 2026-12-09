import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useAppReducedMotion } from '../utils/motion';

export default function CustomCursor() {
  const prefersReducedMotion = useAppReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing glow spring
  const trailX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.6 });
  const trailY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const updateEnabled = () => setEnabled(pointerQuery.matches);
    updateEnabled();

    pointerQuery.addEventListener('change', updateEnabled);
    return () => pointerQuery.removeEventListener('change', updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [role="tab"]')
      );
      setIsInteractive(interactive);
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, isVisible, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      {/* Trailing Ambient Glow Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: isInteractive ? 'var(--glow-soft)' : 'transparent',
          borderColor: 'var(--accent)',
          boxShadow: isInteractive ? '0 0 28px var(--glow)' : '0 0 14px var(--glow)',
        }}
        animate={{
          opacity: isVisible ? (isInteractive ? 0.95 : 0.55) : 0,
          scale: isInteractive ? 1.65 : 1,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[90] mix-blend-screen"
      />

      {/* Crisp Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: 'var(--accent)',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 0.45 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[91]"
      />
    </>
  );
}
