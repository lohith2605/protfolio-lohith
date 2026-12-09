import { useEffect, useRef, useState, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useAppReducedMotion } from '../utils/motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
}

const MAGNET_RADIUS = 80;

export default function MagneticButton({
  children,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useAppReducedMotion();
  const [desktopMagnetic, setDesktopMagnetic] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setDesktopMagnetic(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !desktopMagnetic) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const onMouseMove = (e: globalThis.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
      const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
      const dist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);

      if (dist <= MAGNET_RADIUS) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (e.clientX - centerX) * 0.22;
        const dy = (e.clientY - centerY) * 0.22;
        rawX.set(Math.max(-14, Math.min(14, dx)));
        rawY.set(Math.max(-12, Math.min(12, dy)));
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion, desktopMagnetic, rawX, rawY]);

  return (
    <motion.div
      ref={ref}
      style={
        prefersReducedMotion || !desktopMagnetic
          ? undefined
          : { x: springX, y: springY }
      }
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
