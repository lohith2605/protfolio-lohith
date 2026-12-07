import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { personalInfo, StatCounter } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { useCountUp } from '../hooks/useCountUp';

function StatCard({
  stat,
  inView,
  index,
}: {
  stat: StatCounter;
  inView: boolean;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const value = useCountUp(stat.numericValue, inView, stat.decimals ?? 0, 1100);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="p-5 rounded-2xl glass-card glass-card-hover"
    >
      <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--accent)]">
        {value}
        {stat.suffix ?? ''}
      </p>
      <p className="text-xs sm:text-sm font-semibold text-[var(--text)] mt-1">
        {stat.label}
      </p>
      <p className="font-mono text-[11px] text-[var(--muted)] mt-0.5">
        {stat.sublabel}
      </p>
    </motion.div>
  );
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  // Smooth image parallax linked to section scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="01 / About Me"
          title="Builder, Problem Solver & Educator"
          description="Combining B.Tech Computer Science fundamentals with MERN stack engineering and Tanglish technical teaching."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Photo with Glowing Animated Border + Parallax */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: photoY }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[360px] p-[2px] rounded-3xl overflow-hidden shadow-glow">
              {/* Animated Conic Glowing Border */}
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, var(--accent) 90deg, transparent 180deg, var(--accent-secondary) 270deg, transparent 360deg)',
                }}
                className="absolute -inset-12 opacity-80"
              />

              <div className="relative rounded-[22px] bg-[var(--card)] p-3">
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[var(--bg)] relative">
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.fullName} — Full Stack Web Developer`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/85 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl glass-card flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text)]">
                      <GraduationCap className="w-4 h-4 text-[var(--accent)]" />
                      <span>B.Tech CSE &bull; 2027</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                      {personalInfo.cgpa} CGPA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio + Count-Up Stats */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 sm:p-8 rounded-2xl glass-card space-y-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed"
            >
              <div className="flex flex-wrap items-center gap-3 pb-3 border-b border-[var(--border)] text-xs font-mono text-[var(--text)]">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {personalInfo.college}
                </span>
                <span className="opacity-30">&bull;</span>
                <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                  <MapPin className="w-3.5 h-3.5" />
                  {personalInfo.location}
                </span>
              </div>

              {personalInfo.aboutBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[var(--text)] font-medium' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Count-Up Stats */}
            <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {personalInfo.stats.map((stat, idx) => (
                <StatCard
                  key={stat.label}
                  stat={stat}
                  inView={statsInView}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
