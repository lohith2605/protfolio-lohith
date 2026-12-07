import { motion, useReducedMotion } from 'framer-motion';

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
  const prefersReducedMotion = useReducedMotion();
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${
        isCenter ? 'max-w-2xl mx-auto text-center' : 'max-w-3xl text-left'
      }`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          className="h-[1px] w-6 bg-[var(--accent)]"
          aria-hidden="true"
        />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-accent-gradient leading-[1.14]">
        {title}
      </h2>

      {/* Animated Accent Underline Reveal */}
      <motion.div
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: isCenter ? 'center' : 'left',
          background:
            'linear-gradient(90deg, var(--accent), var(--accent-secondary), transparent)',
        }}
        className={`h-[2px] w-24 mt-4 rounded-full ${isCenter ? 'mx-auto' : ''}`}
      />

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
