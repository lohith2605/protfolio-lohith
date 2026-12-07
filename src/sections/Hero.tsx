import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, MapPin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import ParticleCanvas from '../components/ParticleCanvas';
import MagneticButton from '../components/MagneticButton';
import {
  GithubIcon,
  LinkedinIcon,
  LeetcodeIcon,
  YoutubeIcon,
} from '../components/Icons';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  ready: boolean;
}

export default function Hero({ ready }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(personalInfo.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth typing effect cycling through roles
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(personalInfo.typingRoles[0]);
      return;
    }

    const currentRole = personalInfo.typingRoles[roleIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && typedText === currentRole) {
      delay = 1650;
    } else if (isDeleting && typedText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.typingRoles.length);
      } else {
        const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
        setTypedText(currentRole.slice(0, nextLength));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, prefersReducedMotion]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
        delayChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-14 md:pt-32 md:pb-20 bg-[var(--bg)] overflow-hidden border-b border-[var(--border)]"
    >
      {/* Interactive Particle Canvas */}
      <ParticleCanvas />

      {/* Subtle Grid Mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Gradient Mesh / Floating Ambient Shapes */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.07, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'var(--glow)' }}
        className="pointer-events-none absolute -top-28 right-[-8%] w-[420px] h-[420px] rounded-full blur-[140px] opacity-40"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -20, 0], y: [0, 16, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'var(--accent-secondary)' }}
        className="pointer-events-none absolute bottom-[-12%] left-[-10%] w-[360px] h-[360px] rounded-full blur-[150px] opacity-25"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={ready ? 'visible' : 'hidden'}
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          {/* Availability Pill */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-[var(--text)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{personalInfo.availability}</span>
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-[var(--accent)] mb-3"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Large Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-tight leading-[1.03] text-accent-gradient mb-5"
          >
            {personalInfo.fullName}
          </motion.h1>

          {/* Typing Role Effect */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border-[var(--border-accent)] mb-6 min-h-[42px]"
          >
            <Terminal className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
            <span className="font-mono text-sm sm:text-base font-medium text-[var(--text)]">
              {typedText}
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-5 bg-[var(--accent)] animate-pulse"
            />
          </motion.div>

          {/* Role Subtitle + Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-display text-sm sm:text-base font-medium text-[var(--text)]/90 mb-3"
          >
            {personalInfo.roleTitle}
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mb-9"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 mb-10"
          >
            <MagneticButton>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#projects', 80);
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow hover:opacity-90 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold glass-card text-[var(--text)] hover:border-[var(--border-accent)] hover:shadow-glow transition-all"
              >
                <Download className="w-4 h-4 text-[var(--accent)]" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social Links & Location */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="p-2.5 rounded-xl glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-2.5 rounded-xl glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              title="LeetCode"
              className="p-2.5 rounded-xl glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all"
            >
              <LeetcodeIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube (Tanglish DSA & Web Dev)"
              className="p-2.5 rounded-xl glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-all"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>

            <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 pl-3 border-l border-[var(--border)] font-mono text-xs text-[var(--muted)]">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{personalInfo.location}</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 0.85, duration: 0.5 }}
        className="mt-12 flex justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollToSection('#about', 80)}
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-2 text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
            Scroll
          </span>
          <span className="w-[1px] h-9 bg-[var(--border)] relative overflow-hidden">
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { y: ['-100%', '100%'] }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background:
                  'linear-gradient(to bottom, transparent, var(--accent))',
              }}
              className="absolute inset-x-0 top-0 h-1/2"
            />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
