import { forwardRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { useTilt } from '../hooks/useTilt';
import {
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  VIEWPORT_REVEAL,
  useAppReducedMotion,
} from '../utils/motion';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenDetails: (project: ProjectItem) => void;
}

const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard(
  { project, index, onOpenDetails },
  ref
) {
  const prefersReducedMotion = useAppReducedMotion();
  const { tilt, handlers } = useTilt(5);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.image]);

  const colPos = index % 3;
  const xOffset = colPos === 0 ? -24 : colPos === 2 ? 24 : 0;
  const cardDelay = prefersReducedMotion ? colPos * 0.05 : colPos * 0.12;

  return (
    <motion.article
      ref={ref}
      layout={!prefersReducedMotion}
      variants={{
        hidden: prefersReducedMotion
          ? { opacity: 0, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: xOffset, y: 40, scale: 0.96 },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.72,
            delay: cardDelay,
            ease: EASE_PREMIUM,
          },
        },
        exit: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_REVEAL}
      exit="exit"
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      className="h-full will-change-transform"
    >
      <div
        {...handlers}
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="group relative h-full rounded-2xl glass-card glass-card-hover overflow-hidden flex flex-col transition-transform duration-150 ease-out"
      >
      {/* Pointer-following subtle glow */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(460px circle at ${tilt.spotlightX}% ${tilt.spotlightY}%, var(--glow-soft), transparent 48%)`,
          }}
        />
      )}

      {/* Image Preview with Bottom-to-Top Clip Reveal & Zoom on Hover */}
      <motion.button
        type="button"
        onClick={() => onOpenDetails(project)}
        aria-label={`Open details for ${project.title}`}
        variants={{
          hidden: prefersReducedMotion
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0 }
            : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 },
          visible: {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            transition: {
              duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.85,
              delay: prefersReducedMotion ? 0 : cardDelay + 0.08,
              ease: EASE_PREMIUM,
            },
          },
        }}
        className="group/img relative aspect-[16/10] w-full bg-[var(--surface)] overflow-hidden border-b border-[var(--border)] text-left focus-visible:outline-none"
      >
        {!project.image || imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[var(--surface)] via-[var(--card)] to-[var(--bg)] relative">
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-grid-pattern opacity-40 ${
                prefersReducedMotion ? '' : 'transition-transform duration-700 group-hover/img:scale-105'
              }`}
            />
            <span className="relative z-10 font-display text-lg sm:text-xl font-bold text-accent-gradient leading-snug">
              {project.title}
            </span>
            <span className="relative z-10 font-mono text-[11px] text-[var(--muted)] mt-1">
              {project.subtitle}
            </span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover object-top ${
              prefersReducedMotion ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.06]'
            }`}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent opacity-70 group-hover/img:opacity-85 transition-opacity duration-300"
        />

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[var(--bg)]/85 text-[var(--accent)] border border-[var(--border-accent)] backdrop-blur-md">
            <Sparkles className="w-3 h-3" />
            {project.badge}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-[var(--muted)] bg-[var(--bg)]/80 border border-[var(--border)] backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-[var(--bg)]/90 text-[var(--accent)] border border-[var(--border-accent)] backdrop-blur-md opacity-0 translate-y-1.5 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-300"
        >
          <span>View Preview</span>
          <ArrowUpRight className="w-3 h-3" />
        </span>
      </motion.button>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 relative z-20">
        <h3 className="font-display text-xl font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mt-1 mb-3">
          {project.subtitle}
        </p>

        <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
          {project.shortDescription}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[var(--text)] bg-[var(--surface)] border border-[var(--border)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* GitHub, Live & Case Study Actions */}
        <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} GitHub repository`}
                whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </motion.a>
            )}

            {project.demo ? (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity gold-metallic-btn"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live</span>
              </motion.a>
            ) : (
              <motion.button
                type="button"
                onClick={() => onOpenDetails(project)}
                whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--accent)] bg-[var(--glow-soft)] border border-[var(--border-accent)] hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Preview</span>
              </motion.button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="group/details relative inline-flex items-center gap-1 text-xs font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors pb-0.5"
          >
            <span>Details</span>
            <ArrowUpRight className="w-4 h-4 text-[var(--accent)] transition-transform duration-200 group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 group-hover/details:scale-x-100 origin-left transition-transform duration-300"
            />
          </button>
        </div>
      </div>
      </div>
    </motion.article>
  );
});

export default ProjectCard;
