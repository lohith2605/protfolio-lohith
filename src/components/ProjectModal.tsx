import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Check, AlertCircle, Wrench } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { DURATION_REDUCED_FADE, useAppReducedMotion } from '../utils/motion';

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const [imgError, setImgError] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const pointerDownOnBackdropRef = useRef(false);

  onCloseRef.current = onClose;

  useEffect(() => {
    setImgError(false);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project?.id, project?.image]);

  useEffect(() => {
    if (!isOpen || !project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;

    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth;
    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKeyDown);
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, project]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="project-modal-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onMouseDown={(e) => {
            pointerDownOnBackdropRef.current = e.target === e.currentTarget;
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && pointerDownOnBackdropRef.current) {
              onCloseRef.current();
            }
            pointerDownOnBackdropRef.current = false;
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="project-modal-overlay"
        >
          <motion.div
            key={project.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="project-modal-panel rounded-2xl"
          >
            {/* Header */}
            <div className="flex-shrink-0 sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--card)]">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--glow-soft)] text-[var(--accent)] border border-[var(--border-accent)]">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted)]">
                    {project.category}
                  </span>
                </div>
                <h2
                  id="modal-project-title"
                  className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[var(--text)] leading-snug break-words"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="flex-shrink-0 p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--border-accent)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div
              ref={bodyRef}
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6"
            >
              <div>
                <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-[var(--bg)] border border-[var(--border)] mb-5">
                  {!project.image || imgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[var(--surface)] via-[var(--card)] to-[var(--bg)] relative">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-grid-pattern opacity-40"
                      />
                      <span className="relative z-10 font-display text-2xl sm:text-3xl font-bold text-accent-gradient">
                        {project.title}
                      </span>
                      <span className="relative z-10 font-mono text-xs text-[var(--muted)] mt-1.5">
                        {project.subtitle}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                  {project.subtitle}
                </p>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl glass-card">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text)]/90 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl glass-card border-[var(--border-accent)]">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-2">
                    <Wrench className="w-4 h-4" />
                    <span>My Contribution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text)]/90 leading-relaxed">
                    {project.myContribution}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)] mb-3">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text)]/90 glass-card p-3.5 rounded-xl"
                    >
                      <Check className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--muted)] mb-3">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono rounded-lg bg-[var(--card)] text-[var(--text)] border border-[var(--border)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 px-5 sm:px-7 py-3.5 sm:py-4 border-t border-[var(--border)] bg-[var(--card)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity gold-metallic-btn"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="ml-auto px-4 py-2 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--border-accent)] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
