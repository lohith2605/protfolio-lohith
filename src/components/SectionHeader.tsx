import { motion } from 'framer-motion';
import {
  createFadeUpVariants,
  createMaskedTextVariants,
  createStaggerContainer,
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const isCenter = align === 'center';
  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.11, 0.04);
  const titleVariants = createMaskedTextVariants(prefersReducedMotion, 0.78);
  const descriptionVariants = createFadeUpVariants(prefersReducedMotion, 28, 0.68, 0.98);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_REVEAL}
      className={`mb-12 md:mb-16 ${
        isCenter ? 'max-w-2xl mx-auto text-center' : 'max-w-3xl text-left'
      }`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <motion.span
          variants={{
            hidden: prefersReducedMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0, opacity: 1 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
                ease: EASE_PREMIUM,
              },
            },
          }}
          style={{ transformOrigin: isCenter ? 'center' : 'left' }}
          className="h-[1px] w-6 bg-[var(--accent)]"
          aria-hidden="true"
        />
        <motion.span
          variants={{
            hidden: prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: -18 },
            visible: {
              opacity: 1,
              x: 0,
              transition: {
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.6,
                ease: EASE_PREMIUM,
              },
            },
          }}
          className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]"
        >
          {eyebrow}
        </motion.span>
      </div>

      <div className="overflow-hidden pb-2 -mb-2">
        <motion.h2
          variants={titleVariants}
          className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-accent-gradient leading-[1.22] will-change-transform"
        >
          {title}
        </motion.h2>
      </div>

      {/* Animated Accent Underline Reveal */}
      <motion.div
        variants={{
          hidden: prefersReducedMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0, opacity: 0.3 },
          visible: {
            scaleX: 1,
            opacity: 1,
            transition: {
              duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.75,
              ease: EASE_PREMIUM,
            },
          },
        }}
        style={{
          transformOrigin: isCenter ? 'center' : 'left',
          background:
            'linear-gradient(90deg, var(--accent), var(--accent-secondary), transparent)',
        }}
        className={`h-[2px] w-24 mt-4 rounded-full ${isCenter ? 'mx-auto' : ''}`}
      />

      {description && (
        <motion.p
          variants={descriptionVariants}
          className="mt-4 text-base sm:text-lg text-[var(--muted)] leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
