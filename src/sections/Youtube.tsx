import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ExternalLink, CheckCircle2, Tv } from 'lucide-react';
import { youtubeData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import MagneticButton from '../components/MagneticButton';
import { YoutubeIcon } from '../components/Icons';
import {
  createClipRevealVariants,
  createFadeUpVariants,
  createStaggerContainer,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

export default function Youtube() {
  const prefersReducedMotion = useAppReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const thumbBgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="youtube"
      className="relative py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="05 / YouTube & Content"
          title="Sharing DSA & Web Dev in Tanglish"
          description="Documenting what I learn in algorithms, Java DSA patterns, and full-stack MERN builds for fellow B.Tech students."
        />

        <motion.div
          variants={createFadeUpVariants(prefersReducedMotion, 36, 0.72, 0.97)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="rounded-3xl glass-card glass-card-hover overflow-hidden p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Interactive Video Thumbnail Card with Clip-Path Reveal & Parallax Backdrop */}
            <motion.div
              variants={createClipRevealVariants(prefersReducedMotion, 'bottom', 0.85)}
              className="lg:col-span-6"
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            >
              <a
                href={youtubeData.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${youtubeData.channelName} on YouTube`}
                className="group relative block aspect-[16/9] rounded-2xl overflow-hidden bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--border-accent)] hover:shadow-glow transition-all duration-300"
              >
                {/* Stylized Video Backdrop with Subtle Scroll Parallax */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReducedMotion ? undefined : { y: thumbBgY }}
                  className={`absolute inset-[-10%] bg-grid-pattern opacity-40 will-change-transform ${
                    prefersReducedMotion ? '' : 'group-hover:scale-105 transition-transform duration-700'
                  }`}
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, var(--glow-soft), transparent 68%)',
                  }}
                  className="absolute inset-0 group-hover:opacity-100 opacity-85 transition-opacity duration-300"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--surface)]/90 text-[var(--accent)] border border-[var(--border-accent)]">
                    <Tv className="w-3.5 h-3.5" />
                    {youtubeData.languageTag}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-[var(--muted)] bg-[var(--surface)]/90 border border-[var(--border)]">
                    YouTube Series
                  </span>
                </div>

                {/* Center Play Button with Ambient Pulse + Expanding Glow Rings on Hover */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <div className="relative flex items-center justify-center mb-4">
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute w-16 h-16 rounded-full border border-[var(--accent)]"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute w-24 h-24 rounded-full border border-[var(--accent)] opacity-0 transition-all duration-500 ${
                        prefersReducedMotion
                          ? 'group-hover:opacity-40'
                          : 'scale-75 group-hover:opacity-40 group-hover:scale-125'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute w-20 h-20 rounded-full bg-[var(--glow)] opacity-0 group-hover:opacity-80 blur-md transition-opacity duration-300"
                    />
                    <div className="relative w-16 h-16 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300 gold-metallic-btn">
                      <Play className="w-7 h-7 fill-current ml-0.5 transition-transform duration-200 group-hover:scale-105" />
                    </div>
                  </div>

                  <p className="font-display text-base sm:text-lg font-bold text-[var(--text)] max-w-md">
                    {youtubeData.featuredTitle}
                  </p>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    {youtubeData.featuredSubtitle}
                  </p>
                </div>
              </a>
            </motion.div>

            {/* Channel Story & Topics */}
            <motion.div
              variants={createStaggerContainer(prefersReducedMotion, 0.1, 0.12)}
              className="lg:col-span-6 space-y-5"
            >
              <motion.div
                variants={createFadeUpVariants(prefersReducedMotion, 22, 0.6, 0.98)}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]"
              >
                <YoutubeIcon className="w-4 h-4" />
                <span>{youtubeData.channelName}</span>
              </motion.div>

              <motion.h3
                variants={createFadeUpVariants(prefersReducedMotion, 26, 0.65, 0.98)}
                className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)] leading-snug"
              >
                {youtubeData.tagline}
              </motion.h3>

              <motion.p
                variants={createFadeUpVariants(prefersReducedMotion, 24, 0.65, 0.98)}
                className="text-sm sm:text-base text-[var(--muted)] leading-relaxed"
              >
                {youtubeData.description}
              </motion.p>

              <motion.div
                variants={createStaggerContainer(prefersReducedMotion, 0.08, 0)}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"
              >
                {youtubeData.topics.map((topic) => (
                  <motion.div
                    key={topic}
                    variants={createFadeUpVariants(prefersReducedMotion, 18, 0.55, 0.98)}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="group/topic flex items-start gap-2 text-xs sm:text-sm text-[var(--text)]/90 p-3 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover/topic:scale-110" />
                    <span>{topic}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                variants={createFadeUpVariants(prefersReducedMotion, 18, 0.58, 0.98)}
                className="pt-2"
              >
                <MagneticButton>
                  <a
                    href={youtubeData.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow hover:opacity-90 transition-opacity gold-metallic-btn"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                    <span>Visit YouTube Channel</span>
                    <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </a>
                </MagneticButton>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
