import { useRef, useState, MouseEvent } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  PlayCircle,
  Download,
  MessageSquare,
  Award,
  FolderGit2,
  Video,
  Sparkles,
  LucideIcon,
} from 'lucide-react';
import { personalInfo, StatCounter } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { useCountUp } from '../hooks/useCountUp';
import { scrollToSection } from '../utils/scroll';
import {
  createClipRevealVariants,
  createFadeUpVariants,
  createMaskedTextVariants,
  createStaggerContainer,
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

const statIcons: LucideIcon[] = [Award, FolderGit2, Briefcase, Video];

function StatCard({
  stat,
  inView,
  index,
  isGold,
}: {
  stat: StatCounter;
  inView: boolean;
  index: number;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const value = useCountUp(stat.numericValue, inView, stat.decimals ?? 0, 1100);
  const Icon = statIcons[index % statIcons.length];

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0, y: 0, scale: 1 } : { opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_REVEAL}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{
        duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.7,
        delay: prefersReducedMotion ? index * 0.05 : index * 0.1,
        ease: EASE_PREMIUM,
      }}
      className={
        isGold
          ? 'group relative p-5 rounded-2xl glass-card glass-card-hover will-change-transform'
          : 'group relative p-5 rounded-2xl bg-[#0b1220]/75 backdrop-blur-xl border border-blue-400/15 hover:border-blue-400/50 transition-colors duration-300 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.8)] hover:shadow-[0_0_28px_-6px_rgba(59,130,246,0.38)] will-change-transform'
      }
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div
          className={
            isGold
              ? 'p-2 rounded-xl bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)] text-[#D4AF37] group-hover:text-[#F5E6A8] group-hover:border-[#D4AF37]/50 transition-colors'
              : 'p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400 group-hover:text-blue-300 group-hover:border-blue-400/40 transition-colors'
          }
        >
          <Icon className="w-4 h-4" />
        </div>
        <span
          className={
            isGold
              ? 'font-mono text-[10px] uppercase tracking-widest text-[#B8B8B8]/70'
              : 'font-mono text-[10px] uppercase tracking-widest text-slate-500'
          }
        >
          0{index + 1}
        </span>
      </div>

      <p
        className={
          isGold
            ? 'font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#D4AF37] group-hover:text-[#F5E6A8] transition-colors'
            : 'font-display text-2xl sm:text-3xl font-bold tracking-tight text-blue-400 group-hover:text-blue-300 transition-colors'
        }
      >
        {value}
        {stat.suffix ?? ''}
      </p>
      <p
        className={
          isGold
            ? 'text-xs sm:text-sm font-semibold text-white mt-1'
            : 'text-xs sm:text-sm font-semibold text-slate-100 mt-1'
        }
      >
        {stat.label}
      </p>
      <p
        className={
          isGold
            ? 'font-mono text-[11px] text-[#B8B8B8] mt-0.5'
            : 'font-mono text-[11px] text-slate-400 mt-0.5'
        }
      >
        {stat.sublabel}
      </p>
    </motion.div>
  );
}

export default function About() {
  const { theme } = useTheme();
  const isGold = theme === 'gold';
  const prefersReducedMotion = useAppReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoInView = useInView(photoRef, VIEWPORT_REVEAL);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, {
    once: true,
    amount: 0.15,
    margin: '0px 0px -70px 0px',
  });

  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowTopY = useTransform(scrollYProgress, [0, 1], [-24, 54]);
  const chipReactY = useTransform(scrollYProgress, [0, 1], [16, -22]);
  const chipNodeY = useTransform(scrollYProgress, [0, 1], [-14, 20]);
  const chipJavaY = useTransform(scrollYProgress, [0, 1], [22, -16]);

  const highlightRows = [
    {
      icon: GraduationCap,
      label: 'Education',
      text: `B.Tech CSE at ${personalInfo.college} (${personalInfo.cgpa} CGPA • ${personalInfo.graduation})`,
    },
    {
      icon: Briefcase,
      label: 'Internships',
      text: 'Completed internships at Embrizon Technologies India (Feb–May 2025) and Shnoor International LLC (Oct–Nov 2026), building full-stack MERN features.',
    },
    {
      icon: PlayCircle,
      label: 'LEARNING IN PUBLIC',
      text: 'Sharing what I learn in DSA and web dev through a Tanglish YouTube channel, so other B.Tech students can skip the struggles I went through.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className={
        isGold
          ? 'relative py-20 md:py-28 bg-[#050505] border-b border-[rgba(212,175,55,0.16)] overflow-hidden'
          : 'relative py-20 md:py-28 bg-[#05080f] border-b border-white/[0.06] overflow-hidden'
      }
    >
      {/* 1. Depth: Faint Dot-Grid Background fading at edges */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: isGold
            ? 'radial-gradient(rgba(212, 175, 55, 0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(148, 163, 184, 0.2) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        className="pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_78%_72%_at_50%_50%,#000_42%,transparent_100%)]"
      />

      {/* Soft Radial Glow: Top-Right with Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: glowTopY }}
        className={
          isGold
            ? 'pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#D4AF37]/10 blur-[130px] will-change-transform'
            : 'pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full bg-blue-600/15 blur-[130px] will-change-transform'
        }
      />

      {/* Soft Radial Glow: Behind Photo Area */}
      <div
        aria-hidden="true"
        className={
          isGold
            ? 'pointer-events-none absolute top-1/3 left-4 sm:left-16 w-[360px] h-[360px] rounded-full bg-[#D4AF37]/12 blur-[130px]'
            : 'pointer-events-none absolute top-1/3 left-4 sm:left-16 w-[360px] h-[360px] rounded-full bg-blue-500/15 blur-[130px]'
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading Reveals First with Masked Line + Shimmering Gradient + Self-Drawing Underline */}
        <motion.div
          variants={createStaggerContainer(prefersReducedMotion, 0.1, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <motion.span
              variants={{
                hidden: prefersReducedMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0, opacity: 1 },
                visible: {
                  scaleX: 1,
                  opacity: 1,
                  transition: {
                    duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
                    ease: EASE_PREMIUM,
                  },
                },
              }}
              style={{ transformOrigin: 'left' }}
              className={
                isGold ? 'h-[1px] w-6 bg-[#D4AF37]' : 'h-[1px] w-6 bg-blue-500'
              }
              aria-hidden="true"
            />
            <motion.span
              variants={{
                hidden: prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: -18 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.6,
                    ease: EASE_PREMIUM,
                  },
                },
              }}
              className={
                isGold
                  ? 'font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF37]'
                  : 'font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400'
              }
            >
              01 / About Me
            </motion.span>
          </div>

          {/* Shimmering Gradient Title with Masked Reveal */}
          <div className="relative inline-block overflow-hidden pb-1.5">
            <motion.h2
              variants={createMaskedTextVariants(prefersReducedMotion, 0.78)}
              className={
                isGold
                  ? 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-[#F5E6A8] to-[#D4AF37] bg-clip-text text-transparent will-change-transform'
                  : 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent will-change-transform'
              }
            >
              Builder, Problem Solver &amp; Learner
            </motion.h2>
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-120%' }}
                whileInView={{ x: '140%' }}
                viewport={VIEWPORT_REVEAL}
                transition={{
                  duration: 1.3,
                  delay: 0.25,
                  ease: EASE_PREMIUM,
                }}
                className={
                  isGold
                    ? 'pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F5E6A8]/30 to-transparent skew-x-[-20deg]'
                    : 'pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]'
                }
              />
            )}
          </div>

          {/* Self-Drawing Underline */}
          <motion.div
            variants={{
              hidden: prefersReducedMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0, opacity: 0.3 },
              visible: {
                scaleX: 1,
                opacity: 1,
                transition: {
                  duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.75,
                  ease: EASE_PREMIUM,
                },
              },
            }}
            style={{ transformOrigin: 'left' }}
            className={
              isGold
                ? 'h-[2px] w-28 mt-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5E6A8] to-transparent'
                : 'h-[2px] w-28 mt-2.5 rounded-full bg-gradient-to-r from-blue-500 via-blue-400 to-transparent'
            }
          />

          <motion.p
            variants={createFadeUpVariants(prefersReducedMotion, 28, 0.68, 0.98)}
            className={
              isGold
                ? 'mt-4 text-base sm:text-lg text-[#B8B8B8] leading-relaxed'
                : 'mt-4 text-base sm:text-lg text-slate-400 leading-relaxed'
            }
          >
            Combining B.Tech Computer Science fundamentals with MERN stack engineering and sharing what I learn in Tanglish.
          </motion.p>
        </motion.div>

        {/* Main 2-Column Layout: Photo Left, Glass Text Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Photo Frame + Clip-Path Reveal + Rotating Gradient Border + Parallax Tech Chips */}
          <motion.div
            ref={photoRef}
            initial={
              prefersReducedMotion
                ? { opacity: 0, x: 0, y: 0, scale: 1 }
                : { opacity: 0, x: -28, y: 24, scale: 0.97 }
            }
            animate={photoInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
            transition={{
              duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.75,
              ease: EASE_PREMIUM,
            }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Gentle Floating Wrapper */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-[340px] sm:max-w-[360px]"
            >
              {/* Glow Beneath Frame */}
              <div
                aria-hidden="true"
                className={
                  isGold
                    ? 'pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-14 rounded-full bg-[#D4AF37]/25 blur-2xl'
                    : 'pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-14 rounded-full bg-blue-500/35 blur-2xl'
                }
              />

              {/* Rotating Gradient Border Frame */}
              <div
                className={
                  isGold
                    ? 'relative p-[2px] rounded-3xl overflow-hidden shadow-[0_0_36px_-10px_rgba(212,175,55,0.35)]'
                    : 'relative p-[2px] rounded-3xl overflow-hidden shadow-[0_0_40px_-10px_rgba(59,130,246,0.45)]'
                }
              >
                <motion.div
                  aria-hidden="true"
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  style={{
                    background: isGold
                      ? 'conic-gradient(from 0deg, rgba(212,175,55,0.12) 0deg, #D4AF37 85deg, #F5E6A8 140deg, rgba(140,106,22,0.22) 220deg, #FFD700 300deg, rgba(212,175,55,0.12) 360deg)'
                      : 'conic-gradient(from 0deg, rgba(59,130,246,0.15) 0deg, #3b82f6 85deg, #60a5fa 140deg, rgba(30,64,175,0.2) 220deg, #38bdf8 300deg, rgba(59,130,246,0.15) 360deg)',
                  }}
                  className="absolute -inset-14"
                />

                <div
                  className={
                    isGold
                      ? 'relative rounded-[22px] bg-[#0A0A0A] p-3'
                      : 'relative rounded-[22px] bg-[#0b1220] p-3'
                  }
                >
                  <motion.div
                    variants={createClipRevealVariants(prefersReducedMotion, 'bottom', 0.9)}
                    initial="hidden"
                    animate={photoInView ? 'visible' : 'hidden'}
                    className={
                      isGold
                        ? 'aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#050505] relative'
                        : 'aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#05080f] relative'
                    }
                  >
                    <motion.img
                      src={personalInfo.profileImage}
                      alt={`${personalInfo.fullName} — Full Stack Web Developer`}
                      initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.12 }}
                      animate={photoInView ? { scale: 1 } : undefined}
                      transition={{ duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.95, ease: EASE_PREMIUM }}
                      className="w-full h-full object-cover object-top will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className={
                        isGold
                          ? 'absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent'
                          : 'absolute inset-0 bg-gradient-to-t from-[#05080f]/85 via-transparent to-transparent'
                      }
                    />

                    <div
                      className={
                        isGold
                          ? 'absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#101010]/85 backdrop-blur-md border border-[rgba(212,175,55,0.25)] flex items-center justify-between gap-2'
                          : 'absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#0b1220]/85 backdrop-blur-md border border-blue-400/20 flex items-center justify-between gap-2'
                      }
                    >
                      <div
                        className={
                          isGold
                            ? 'inline-flex items-center gap-1.5 text-xs font-medium text-white'
                            : 'inline-flex items-center gap-1.5 text-xs font-medium text-slate-100'
                        }
                      >
                        <GraduationCap
                          className={
                            isGold
                              ? 'w-4 h-4 text-[#D4AF37]'
                              : 'w-4 h-4 text-blue-400'
                          }
                        />
                        <span>B.Tech CSE &bull; 2027</span>
                      </div>
                      <span
                        className={
                          isGold
                            ? 'font-mono text-xs font-semibold text-[#F5E6A8]'
                            : 'font-mono text-xs font-semibold text-blue-400'
                        }
                      >
                        {personalInfo.cgpa} CGPA
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Floating Tech Chips with Scroll Parallax */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: chipReactY }}
                className={
                  isGold
                    ? 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card shadow-[0_8px_24px_-6px_rgba(212,175,55,0.28)] absolute -top-3 -left-5 z-20'
                    : 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0f1a2e]/90 backdrop-blur-md border border-blue-400/30 shadow-[0_8px_24px_-6px_rgba(59,130,246,0.4)] absolute -top-3 -left-5 z-20'
                }
              >
                <span
                  className={
                    isGold
                      ? 'w-2 h-2 rounded-full bg-[#D4AF37]'
                      : 'w-2 h-2 rounded-full bg-blue-400'
                  }
                />
                <span
                  className={
                    isGold
                      ? 'font-mono text-xs font-semibold text-white'
                      : 'font-mono text-xs font-semibold text-slate-100'
                  }
                >
                  React
                </span>
              </motion.div>

              <motion.div
                style={prefersReducedMotion ? undefined : { y: chipNodeY }}
                className={
                  isGold
                    ? 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card shadow-[0_8px_24px_-6px_rgba(212,175,55,0.28)] absolute top-14 -right-6 z-20'
                    : 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0f1a2e]/90 backdrop-blur-md border border-blue-400/30 shadow-[0_8px_24px_-6px_rgba(59,130,246,0.4)] absolute top-14 -right-6 z-20'
                }
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span
                  className={
                    isGold
                      ? 'font-mono text-xs font-semibold text-white'
                      : 'font-mono text-xs font-semibold text-slate-100'
                  }
                >
                  Node.js
                </span>
              </motion.div>

              <motion.div
                style={prefersReducedMotion ? undefined : { y: chipJavaY }}
                className={
                  isGold
                    ? 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card shadow-[0_8px_24px_-6px_rgba(212,175,55,0.28)] absolute bottom-16 -left-6 z-20'
                    : 'hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0f1a2e]/90 backdrop-blur-md border border-blue-400/30 shadow-[0_8px_24px_-6px_rgba(59,130,246,0.4)] absolute bottom-16 -left-6 z-20'
                }
              >
                <span
                  className={
                    isGold
                      ? 'w-2 h-2 rounded-full bg-[#F5E6A8]'
                      : 'w-2 h-2 rounded-full bg-sky-400'
                  }
                />
                <span
                  className={
                    isGold
                      ? 'font-mono text-xs font-semibold text-white'
                      : 'font-mono text-xs font-semibold text-slate-100'
                  }
                >
                  Java
                </span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Glassmorphism Text Card with Cursor Spotlight & Coordinated Sequence */}
          <motion.div
            variants={createFadeUpVariants(prefersReducedMotion, 36, 0.75, 0.97)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_REVEAL}
            className="lg:col-span-7"
          >
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={() =>
                setSpotlight((prev) => ({ ...prev, active: false }))
              }
              className={
                isGold
                  ? 'relative rounded-2xl glass-card glass-card-hover p-6 sm:p-8'
                  : 'relative rounded-2xl bg-[#0b1220]/70 backdrop-blur-xl border border-blue-400/15 p-6 sm:p-8 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.85)] overflow-hidden'
              }
            >
              {/* Cursor-Following Spotlight Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: spotlight.active ? 1 : 0,
                  background: isGold
                    ? `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(212, 175, 55, 0.12), transparent 55%)`
                    : `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.14), transparent 55%)`,
                }}
              />

              <motion.div
                variants={createStaggerContainer(prefersReducedMotion, 0.11, 0.12)}
                className="relative z-10 space-y-6"
              >
                {/* Bold Intro Line */}
                <motion.p
                  variants={createFadeUpVariants(prefersReducedMotion, 24, 0.65, 0.99)}
                  className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white leading-snug"
                >
                  I&apos;m {personalInfo.fullName} — a final-year B.Tech CSE
                  student building scalable{' '}
                  <span className={isGold ? 'text-[#F5E6A8]' : 'text-blue-400'}>
                    MERN
                  </span>{' '}
                  applications and mastering{' '}
                  <span className={isGold ? 'text-[#F5E6A8]' : 'text-blue-400'}>
                    DSA in Java
                  </span>
                  .
                </motion.p>

                {/* Three Short Icon Rows */}
                <div className="space-y-3.5 pt-2">
                  {highlightRows.map((row) => {
                    const Icon = row.icon;
                    return (
                      <motion.div
                        key={row.label}
                        variants={createFadeUpVariants(prefersReducedMotion, 22, 0.6, 0.99)}
                        whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                        transition={{ duration: 0.2 }}
                        className={
                          isGold
                            ? 'group/row flex items-start gap-3.5 p-3 rounded-xl bg-[#0A0A0A]/80 border border-[rgba(212,175,55,0.18)] hover:border-[rgba(212,175,55,0.4)] transition-colors'
                            : 'group/row flex items-start gap-3.5 p-3 rounded-xl bg-[#05080f]/60 border border-white/[0.06] hover:border-blue-400/30 transition-colors'
                        }
                      >
                        <div
                          className={
                            isGold
                              ? 'p-2 rounded-lg bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)] text-[#D4AF37] flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover/row:scale-110'
                              : 'p-2 rounded-lg bg-blue-500/10 border border-blue-400/20 text-blue-400 flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover/row:scale-110'
                          }
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span
                            className={
                              isGold
                                ? 'block font-mono text-[11px] uppercase tracking-wider text-[#D4AF37]'
                                : 'block font-mono text-[11px] uppercase tracking-wider text-blue-400'
                            }
                          >
                            {row.label}
                          </span>
                          <p
                            className={
                              isGold
                                ? 'text-xs sm:text-sm text-[#B8B8B8] leading-relaxed mt-0.5'
                                : 'text-xs sm:text-sm text-slate-300 leading-relaxed mt-0.5'
                            }
                          >
                            {row.text}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Small "Currently: ..." Status Line */}
                <motion.div
                  variants={createFadeUpVariants(prefersReducedMotion, 18, 0.58, 0.99)}
                  className={
                    isGold
                      ? 'flex items-center gap-2 pt-2 border-t border-[rgba(212,175,55,0.16)] text-xs sm:text-sm text-[#B8B8B8]'
                      : 'flex items-center gap-2 pt-2 border-t border-white/[0.07] text-xs sm:text-sm text-slate-300'
                  }
                >
                  <Sparkles
                    className={
                      isGold
                        ? 'w-4 h-4 text-[#D4AF37] flex-shrink-0'
                        : 'w-4 h-4 text-blue-400 flex-shrink-0'
                    }
                  />
                  <p>
                    <span
                      className={
                        isGold
                          ? 'font-mono text-[#F5E6A8] font-semibold'
                          : 'font-mono text-blue-400 font-semibold'
                      }
                    >
                      Currently:
                    </span>{' '}
                    Shipping full-stack projects, practicing Java DSA, and open
                    to SDE / Full-Stack internships.
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  variants={createFadeUpVariants(prefersReducedMotion, 18, 0.58, 0.99)}
                  className="flex flex-wrap items-center gap-3.5 pt-2"
                >
                  <motion.a
                    href={personalInfo.resumeUrl}
                    download={personalInfo.resumeFileName}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className={
                      isGold
                        ? 'gold-metallic-btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all'
                        : 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_24px_-4px_rgba(59,130,246,0.5)] transition-colors'
                    }
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </motion.a>

                  <motion.a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact', 80);
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className={
                      isGold
                        ? 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold glass-card text-white hover:border-[rgba(212,175,55,0.5)] hover:shadow-[0_0_22px_-6px_rgba(212,175,55,0.3)] transition-all'
                        : 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#0f1a2e]/80 text-slate-100 border border-blue-400/25 hover:border-blue-400/60 hover:shadow-[0_0_22px_-6px_rgba(59,130,246,0.35)] transition-all'
                    }
                  >
                    <MessageSquare
                      className={
                        isGold
                          ? 'w-4 h-4 text-[#D4AF37]'
                          : 'w-4 h-4 text-blue-400'
                      }
                    />
                    <span>Let&apos;s Talk</span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Four Stat Cards Below */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {personalInfo.stats.map((stat, idx) => (
            <StatCard
              key={stat.label}
              stat={stat}
              inView={statsInView}
              index={idx}
              isGold={isGold}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
