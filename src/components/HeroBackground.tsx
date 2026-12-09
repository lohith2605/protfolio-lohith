import { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAppReducedMotion } from '../utils/motion';

interface HeroBackgroundProps {
  isInView: boolean;
  gridY: MotionValue<number>;
  orbRightY: MotionValue<number>;
  orbLeftY: MotionValue<number>;
}

export default function HeroBackground({
  isInView,
  gridY,
  orbRightY,
  orbLeftY,
}: HeroBackgroundProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerActiveRef = useRef(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  const pointerX = useMotionValue(-9999);
  const pointerY = useMotionValue(-9999);
  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 26, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 26, mass: 0.5 });

  const radialGlowBg = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, var(--glow), transparent 68%)`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setIsDesktopPointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !isInView) {
      pointerActiveRef.current = false;
      return;
    }

    const onMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointerActiveRef.current = true;
        pointerX.set(x);
        pointerY.set(y);
      } else {
        pointerActiveRef.current = false;
      }
    };

    const onLeave = () => {
      pointerActiveRef.current = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isDesktopPointer, prefersReducedMotion, isInView, pointerX, pointerY]);

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const rgb =
      styles.getPropertyValue('--particle-rgb').trim() ||
      (theme === 'blue' ? '59, 130, 246' : '212, 175, 55');

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastFrameTime = 0;
    const spacing = 30;
    const radiusInfluence = 155;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (now: number) => {
      if (!isInView) return;

      // Cap canvas work at 60fps
      if (now - lastFrameTime >= 16) {
        lastFrameTime = now;
        ctx.clearRect(0, 0, width, height);

        const px = smoothX.get();
        const py = smoothY.get();
        const hasCursor = pointerActiveRef.current;

        const cols = Math.ceil(width / spacing);
        const rows = Math.ceil(height / spacing);

        for (let r = 0; r <= rows; r++) {
          const y = r * spacing + 14;
          for (let c = 0; c <= cols; c++) {
            const x = c * spacing + 14;
            let alpha = 0.14;
            let dotRadius = 1.1;

            if (hasCursor) {
              const dx = x - px;
              const dy = y - py;
              const distSq = dx * dx + dy * dy;
              if (distSq < radiusInfluence * radiusInfluence) {
                const factor = 1 - Math.sqrt(distSq) / radiusInfluence;
                alpha += factor * 0.58;
                dotRadius += factor * 1.25;
              }
            }

            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    resize();
    if (isInView) {
      rafId = requestAnimationFrame(renderFrame);
    }

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isDesktopPointer, prefersReducedMotion, isInView, theme, smoothX, smoothY]);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Touch / Reduced-motion fallback static dot grid; Desktop interactive canvas */}
      {isDesktopPointer && !prefersReducedMotion ? (
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-[-4%] will-change-transform"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block opacity-90"
          />
        </motion.div>
      ) : (
        <div
          style={{
            backgroundImage:
              'radial-gradient(rgba(var(--particle-rgb), 0.18) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
          className="absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_50%,transparent_100%)]"
        />
      )}

      {/* Pointer-following soft radial glow (desktop only) */}
      {isDesktopPointer && !prefersReducedMotion && isInView && (
        <motion.div
          style={{ background: radialGlowBg }}
          className="absolute inset-0 opacity-30 transition-opacity duration-300"
        />
      )}

      {/* Slowly drifting blurred gradient orbs in theme colors */}
      <motion.div
        style={
          prefersReducedMotion
            ? { background: 'var(--glow)' }
            : { background: 'var(--glow)', y: orbRightY }
        }
        animate={
          prefersReducedMotion || !isInView
            ? undefined
            : { x: [0, 28, -10, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 right-[-8%] w-[420px] h-[420px] rounded-full blur-[140px] opacity-40 will-change-transform"
      />

      <motion.div
        style={
          prefersReducedMotion
            ? { background: 'var(--accent-secondary)' }
            : { background: 'var(--accent-secondary)', y: orbLeftY }
        }
        animate={
          prefersReducedMotion || !isInView
            ? undefined
            : { x: [0, -24, 12, 0], scale: [1, 0.95, 1.06, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-12%] left-[-10%] w-[360px] h-[360px] rounded-full blur-[150px] opacity-25 will-change-transform"
      />
    </div>
  );
}
