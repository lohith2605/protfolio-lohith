import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { useTilt } from '../hooks/useTilt';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpenDetails: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  index,
  onOpenDetails,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { tilt, handlers } = useTilt(5);

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      {...handlers}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group relative rounded-2xl glass-card glass-card-hover overflow-hidden flex flex-col will-change-transform"
    >
      {/* Pointer-following subtle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(460px circle at ${tilt.spotlightX}% ${tilt.spotlightY}%, var(--glow-soft), transparent 48%)`,
        }}
      />

      {/* Image Preview with Zoom on Hover */}
      <div className="relative aspect-[16/10] w-full bg-[var(--surface)] overflow-hidden border-b border-[var(--border)]">
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent opacity-70"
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
      </div>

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
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenDetails(project)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--accent)] bg-[var(--glow-soft)] border border-[var(--border-accent)] hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
