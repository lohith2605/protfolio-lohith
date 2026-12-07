import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { timelineData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked timeline line drawing
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 80%', 'end 65%'],
  });

  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="03 / Experience & Education"
          title="Journey So Far"
          description="Industry internship at Embrizon Technologies alongside my final-year B.Tech Computer Science & Engineering degree."
          align="center"
        />

        {/* Timeline Track */}
        <div ref={trackRef} className="max-w-5xl mx-auto relative">
          {/* Background Line (left on mobile, center on md+) */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-[var(--border)] rounded-full"
          />

          {/* Scroll-Drawn Animated Line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : scrollYProgress,
              transformOrigin: 'top',
              background:
                'linear-gradient(to bottom, var(--accent), var(--accent-secondary))',
            }}
            className="absolute left-5 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 rounded-full shadow-glow"
          />

          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isWork = item.type === 'experience';

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node Marker */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 z-10 w-10 h-10 rounded-full bg-[var(--card)] border-2 border-[var(--accent)] text-[var(--accent)] flex items-center justify-center shadow-glow">
                    {isWork ? (
                      <Briefcase className="w-4 h-4" />
                    ) : (
                      <GraduationCap className="w-4 h-4" />
                    )}
                  </div>

                  {/* Alternating Slide-In Card */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: isLeft ? -42 : 42, y: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div className="p-6 sm:p-7 rounded-2xl glass-card glass-card-hover">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--glow-soft)] text-[var(--accent)] border border-[var(--border-accent)]">
                          {item.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                          <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[var(--text)]">
                        {item.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-xs sm:text-sm text-[var(--muted)]">
                        <span className="font-semibold text-[var(--accent)]">
                          {item.organization}
                        </span>
                        <span>&bull;</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {item.location}
                        </span>
                        <span>&bull;</span>
                        <span className="font-mono text-xs text-[var(--text)]">
                          {item.highlightMetric}
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm text-[var(--muted)] leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[var(--border)] space-y-2">
                        {item.highlights.map((h, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)]/90"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono text-[var(--muted)] bg-[var(--bg)] border border-[var(--border)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
