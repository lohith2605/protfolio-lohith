import { motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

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
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="p-5 rounded-2xl glass-card glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-[var(--glow-soft)] border border-[var(--border-accent)] text-[var(--accent)]">
                    <Award className="w-4 h-4" />
                  </div>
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
