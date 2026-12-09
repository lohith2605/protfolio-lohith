import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ChevronDown, Download, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import HeroBackground from '../components/HeroBackground';
import RevealLetters from '../components/RevealLetters';
import HeroCodeCard from '../components/HeroCodeCard';
import MagneticButton from '../components/MagneticButton';
import { scrollToSection } from '../utils/scroll';
import { DURATION_REDUCED_FADE, EASE_PREMIUM, useAppReducedMotion } from '../utils/motion';

interface HeroProps {
  ready: boolean;
}

const HERO_ROLES = [
  'Full Stack Developer',
  'MERN Learner',
  'DSA in Java',
  'Learning in Public',
] as const;

const LONGEST_ROLE = 'Full Stack Developer';

export default function Hero({ ready }: HeroProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.01 });

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleLoopActive, setRoleLoopActive] = useState(false);

  // Scroll-out depth & parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const orbRightY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbLeftY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.42]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  // Begin role typing loop at 1.2s choreography mark
  useEffect(() => {
    if (prefersReducedMotion || !ready) {
      setRoleLoopActive(false);
      setTypedText(HERO_ROLES[0]);
      return;
    }

    const startTimer = window.setTimeout(() => {
      setRoleLoopActive(true);
    }, 1200);

    return () => window.clearTimeout(startTimer);
  }, [ready, prefersReducedMotion]);

  // Typing (~55ms/char) & deleting loop across the 4 Hero roles with 1.6s pause
  useEffect(() => {
    if (prefersReducedMotion || !roleLoopActive) {
      setTypedText(HERO_ROLES[0]);
      return;
    }

    const currentRole = HERO_ROLES[roleIndex];
    let delay = isDeleting ? 35 : 55;

    if (!isDeleting && typedText === currentRole) {
      delay = 1600;
    } else if (isDeleting && typedText === '') {
      delay = 240;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
      } else {
        const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
        setTypedText(currentRole.slice(0, nextLength));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, roleLoopActive, prefersReducedMotion]);

  const fadeSlide = (delaySec: number, yFrom = 18, reducedDelaySec = 0) => ({
    initial: prefersReducedMotion
      ? { opacity: 0, y: 0 }
      : { opacity: 0, y: yFrom },
    animate: ready
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: prefersReducedMotion ? 0 : yFrom },
    transition: {
      duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
      delay: prefersReducedMotion ? reducedDelaySec : delaySec,
      ease: EASE_PREMIUM,
    },
  });

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-24 md:pt-32 md:pb-28 bg-[var(--bg)] overflow-hidden border-b border-[var(--border)]"
    >
      {/* 0s: Cursor-reactive dot-grid, smoothed pointer glow & slow drifting orbs */}
      <HeroBackground
        isInView={isHeroInView}
        gridY={gridY}
        orbRightY={orbRightY}
        orbLeftY={orbLeftY}
      />

      <motion.div
        style={
          prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }
        }
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Intro Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* 0.1s (reduced: 0s): Status Pill */}
            <motion.div {...fadeSlide(0.1, 14, 0)} className="mb-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border-[var(--border-accent)] text-xs font-medium text-[var(--text)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!prefersReducedMotion && isHeroInView && (
                    <motion.span
                      animate={{ scale: [1, 1.85, 1], opacity: [0.85, 0, 0.85] }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
                </span>
                <span>Open to opportunities</span>
              </div>
            </motion.div>

            {/* 0.25s (reduced: 0.08s): Eyebrow */}
            <motion.p
              initial={
                prefersReducedMotion
                  ? { opacity: 0, x: 0, scaleX: 1 }
                  : { opacity: 0, x: -16, scaleX: 1.04 }
              }
              animate={
                ready
                  ? { opacity: 1, x: 0, scaleX: 1 }
                  : prefersReducedMotion
                    ? { opacity: 0, x: 0, scaleX: 1 }
                    : { opacity: 0, x: -16, scaleX: 1.04 }
              }
              transition={{
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
                delay: prefersReducedMotion ? 0.08 : 0.25,
                ease: EASE_PREMIUM,
              }}
              style={{ transformOrigin: 'left' }}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-[var(--accent)] mb-3 will-change-transform"
            >
              Hello, I&apos;m
            </motion.p>

            {/* 0.4s ("Lohith"), 0.7s ("Basetti"), ~1.5s shine (reduced: 0.16s name fade) */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[4.85rem] xl:text-[5.25rem] font-bold tracking-tight leading-[1.08] mb-5 min-h-[1.08em]">
              <RevealLetters
                firstWord={personalInfo.name}
                secondWord="Basetti"
                start={ready}
                firstWordDelay={prefersReducedMotion ? 0.16 : 0.4}
                secondWordDelay={0.7}
                shineDelay={1.5}
              />
            </h1>

            {/* 1.2s (reduced: 0.30s): Role Pill */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0 }
                  : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.3 }
              }
              animate={
                ready
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                  : prefersReducedMotion
                    ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0 }
                    : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.3 }
              }
              transition={{
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
                delay: prefersReducedMotion ? 0.3 : 1.2,
                ease: EASE_PREMIUM,
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border-[var(--border-accent)] mb-6 min-h-[44px]"
            >
              <Terminal className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
              <span className="relative inline-flex items-center font-mono text-sm sm:text-base font-medium text-[var(--text)]">
                {/* Invisible longest role reserves exact width & height (CLS = 0) */}
                <span
                  aria-hidden="true"
                  className="opacity-0 select-none pointer-events-none whitespace-nowrap pr-2"
                >
                  {LONGEST_ROLE}
                </span>
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 inline-flex items-center whitespace-nowrap after:content-[''] after:inline-block after:w-[2px] after:h-5 after:ml-1 after:bg-[var(--accent)] ${
                    prefersReducedMotion ? '' : 'after:animate-pulse'
                  }`}
                >
                  {typedText || '\u00A0'}
                </span>
              </span>
            </motion.div>

            {/* 1.6s (reduced: 0.44s): Description */}
            <motion.div {...fadeSlide(1.6, 18, 0.44)} className="max-w-2xl mb-9">
              <p className="font-display text-sm sm:text-base font-medium text-[var(--text)]/90 mb-2.5">
                {personalInfo.roleTitle}
              </p>
              <p className="text-sm sm:text-lg text-[var(--muted)] leading-relaxed">
                {personalInfo.tagline}
              </p>
            </motion.div>

            {/* 1.8s (reduced: 0.58s): Magnetic CTA Buttons */}
            <motion.div
              {...fadeSlide(1.8, 18, 0.58)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#projects', 80);
                  }}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow hover:opacity-90 transition-all gold-metallic-btn"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold glass-card text-[var(--text)] hover:border-[var(--border-accent)] hover:shadow-glow transition-all"
                >
                  <Download className="w-4 h-4 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* 2.0s: Right Code Card (desktop >= 1024px only, slides from x: 40) */}
          <div className="hidden lg:block lg:col-span-5">
            <HeroCodeCard
              start={ready}
              delayMs={prefersReducedMotion ? 720 : 2000}
              scrollYProgress={scrollYProgress}
              isHeroInView={isHeroInView}
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll Cue (bobs gently & fades out on scroll) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#about', 80);
          }}
          aria-label="Scroll down to About section"
          initial={prefersReducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 10 }}
          animate={
            ready
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: prefersReducedMotion ? 0 : 10 }
          }
          transition={{
            duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.45,
            delay: prefersReducedMotion ? 0.85 : 2.1,
            ease: EASE_PREMIUM,
          }}
          className="group inline-flex flex-col items-center gap-1 text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
            Scroll
          </span>
          <motion.span
            aria-hidden="true"
            animate={
              prefersReducedMotion || !isHeroInView
                ? undefined
                : { y: [0, 6, 0] }
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full glass-card border-[var(--border-accent)] text-[var(--accent)]"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
