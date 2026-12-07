import { motion, useReducedMotion } from 'framer-motion';
import { Play, ExternalLink, CheckCircle2, Tv } from 'lucide-react';
import { youtubeData } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { YoutubeIcon } from '../components/Icons';

export default function Youtube() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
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
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl glass-card glass-card-hover overflow-hidden p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Interactive Video Thumbnail Card with Play-Button Hover Effect */}
            <div className="lg:col-span-6">
              <a
                href={youtubeData.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${youtubeData.channelName} on YouTube`}
                className="group relative block aspect-[16/9] rounded-2xl overflow-hidden bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--border-accent)] transition-all"
              >
                {/* Stylized Video Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-grid-pattern opacity-40 group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, var(--glow-soft), transparent 68%)',
                  }}
                  className="absolute inset-0"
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

                {/* Center Play Button with Expanding Glow Rings on Hover */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <div className="relative flex items-center justify-center mb-4">
                    <span
                      aria-hidden="true"
                      className="absolute w-24 h-24 rounded-full border border-[var(--accent)] opacity-0 scale-75 group-hover:opacity-40 group-hover:scale-125 transition-all duration-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute w-20 h-20 rounded-full bg-[var(--glow)] opacity-0 group-hover:opacity-80 blur-md transition-opacity duration-300"
                    />
                    <div className="relative w-16 h-16 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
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
            </div>

            {/* Channel Story & Topics */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                <YoutubeIcon className="w-4 h-4" />
                <span>{youtubeData.channelName}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)] leading-snug">
                {youtubeData.tagline}
              </h3>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {youtubeData.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {youtubeData.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)]/90 p-3 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={youtubeData.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow hover:opacity-90 transition-opacity"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  <span>Visit YouTube Channel</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
