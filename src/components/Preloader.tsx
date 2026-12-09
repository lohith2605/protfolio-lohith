import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { useAppReducedMotion } from '../utils/motion';

interface PreloaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

export default function Preloader({ isVisible, onComplete }: PreloaderProps) {
  const prefersReducedMotion = useAppReducedMotion();

  useEffect(() => {
    if (!isVisible) return;
    const duration = prefersReducedMotion ? 100 : 1050;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [isVisible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] px-6"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Initials Badge */}
            <div className="relative w-16 h-16 rounded-2xl glass-card flex items-center justify-center mb-5 shadow-glow border border-[var(--border-accent)]">
              <span className="font-display text-2xl font-bold tracking-wider text-accent-gradient">
                {personalInfo.initials}
              </span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { scale: [1, 1.35, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[var(--accent)] shadow-glow"
              />
            </div>

            <p className="font-display text-base font-semibold tracking-tight text-[var(--text)] mb-1">
              {personalInfo.fullName}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--muted)] mb-5">
              MERN &bull; DSA in Java
            </p>

            {/* Animated Progress Hairline */}
            <div className="w-48 h-[2px] rounded-full bg-[var(--border)] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'left',
                  background:
                    'linear-gradient(90deg, var(--accent-secondary), var(--accent))',
                }}
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
