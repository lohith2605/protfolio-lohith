import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import {
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

export default function Achievements() {
  const prefersReducedMotion = useAppReducedMotion();

  return (
    <section
      id="achievements"
      className="relative py-20 md:py-24 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="06 / Achievements & Certifications"
          title="Credentials & Milestones"
          description="Verified technical coursework, internship credentials, and academic milestones."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0, y: 0, scale: 1 }
                  : { opacity: 0, y: 38, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_REVEAL}
              transition={{
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.7,
                delay: prefersReducedMotion ? idx * 0.05 : idx * 0.12,
                ease: EASE_PREMIUM,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group p-5 rounded-2xl glass-card glass-card-hover flex flex-col justify-between will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0, scale: 1, rotate: 0 }
                        : { scale: 0.55, rotate: -14 }
                    }
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={VIEWPORT_REVEAL}
                    transition={{
                      duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
                      delay: prefersReducedMotion ? idx * 0.05 : idx * 0.12 + 0.12,
                      ease: EASE_PREMIUM,
                    }}
                    className={`p-2 rounded-lg bg-[var(--glow-soft)] border border-[var(--border-accent)] text-[var(--accent)] ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                  </motion.div>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[var(--text)] leading-snug">
                  {item.title}
                </h3>
                <p className="font-mono text-[11px] text-[var(--accent)] mt-1">
                  {item.issuer}
                </p>
                <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border)]">
                <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface)] text-[var(--text)] border border-[var(--border)]">
                  {item.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
