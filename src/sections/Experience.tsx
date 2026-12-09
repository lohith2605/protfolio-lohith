import { useRef, useState, MouseEvent, ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import {
  experienceData,
  educationData,
  ExperienceItem,
  EducationItem,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import {
  createMaskedTextVariants,
  createStaggerContainer,
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

function SpotlightGlassCard({
  children,
  className = '',
  isGold,
}: {
  children: ReactNode;
  className?: string;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={
        isGold
          ? `relative rounded-2xl glass-card glass-card-hover ${className}`
          : `relative rounded-2xl bg-[#0b1220]/70 backdrop-blur-xl border border-blue-400/15 hover:border-blue-400/40 transition-colors duration-300 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.85)] overflow-hidden ${className}`
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: isGold
            ? `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(212, 175, 55, 0.12), transparent 55%)`
            : `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.14), transparent 55%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function TimelineDot({ delay, isGold }: { delay: number; isGold: boolean }) {
  const prefersReducedMotion = useAppReducedMotion();

  return (
    <div className="absolute left-0 top-6 -translate-x-1/2 z-10 flex items-center justify-center">
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 1, opacity: 0.9 }}
          whileInView={{ scale: 2.5, opacity: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.9, delay, ease: 'easeOut' }}
          className={
            isGold
              ? 'absolute w-3.5 h-3.5 rounded-full bg-[#D4AF37]/70 pointer-events-none'
              : 'absolute w-3.5 h-3.5 rounded-full bg-[#3b82f6]/70 pointer-events-none'
          }
        />
      )}
      <motion.span
        initial={prefersReducedMotion ? { opacity: 0, scale: 1 } : { scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={VIEWPORT_REVEAL}
        transition={{
          duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.45,
          delay: prefersReducedMotion ? 0 : delay,
          ease: EASE_PREMIUM,
        }}
        className={
          isGold
            ? 'relative w-3.5 h-3.5 rounded-full bg-[#050505] border-2 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
            : 'relative w-3.5 h-3.5 rounded-full bg-[#05080f] border-2 border-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.7)]'
        }
      />
    </div>
  );
}

function TimelineTrack({
  endLabel,
  isGold,
  children,
}: {
  endLabel: string;
  isGold: boolean;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useAppReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 75%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const tipY = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const tipOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.94, 1],
    [0, 1, 1, 0]
  );

  return (
    <div ref={trackRef} className="relative ml-2">
      {/* Faint gradient background rail ending exactly at the final node */}
      <div
        aria-hidden="true"
        style={{
          background: isGold
            ? 'linear-gradient(to bottom, transparent 0%, rgba(212,175,55,0.16) 18%, rgba(212,175,55,0.16) 82%, transparent 100%)'
            : 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.08) 18%, rgba(255,255,255,0.08) 82%, transparent 100%)',
        }}
        className="absolute left-0 top-6 bottom-3 w-[2px] -translate-x-1/2 rounded-full"
      />

      {/* Scroll-drawn gradient line */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: prefersReducedMotion ? 1 : smoothProgress,
          transformOrigin: 'top',
          background: isGold
            ? 'linear-gradient(to bottom, transparent 0%, #D4AF37 18%, #D4AF37 82%, transparent 100%)'
            : 'linear-gradient(to bottom, transparent 0%, #3b82f6 18%, #3b82f6 82%, transparent 100%)',
        }}
        className={
          isGold
            ? 'absolute left-0 top-6 bottom-3 w-[2px] -translate-x-1/2 rounded-full drop-shadow-[0_0_8px_rgba(212,175,55,0.45)] will-change-transform'
            : 'absolute left-0 top-6 bottom-3 w-[2px] -translate-x-1/2 rounded-full drop-shadow-[0_0_8px_rgba(59,130,246,0.55)] will-change-transform'
        }
      />

      {/* Glowing dot at the leading tip */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="absolute left-0 top-6 bottom-3 pointer-events-none z-20"
        >
          <motion.div
            style={{ y: tipY, opacity: tipOpacity }}
            className="w-0 h-full will-change-transform"
          >
            <span
              className={
                isGold
                  ? 'block w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD700] shadow-[0_0_12px_3px_rgba(212,175,55,0.75)]'
                  : 'block w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b82f6] shadow-[0_0_12px_3px_rgba(59,130,246,0.9)]'
              }
            />
          </motion.div>
        </div>
      )}

      {children}

      {/* Final End Node anchored precisely at bottom-3 */}
      <div className="mt-5 relative pl-7 sm:pl-8 h-6 flex items-center">
        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.85 }}
              whileInView={{ scale: 2.2, opacity: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className={
                isGold
                  ? 'absolute w-4 h-4 rounded-full bg-[#D4AF37]/65 pointer-events-none'
                  : 'absolute w-4 h-4 rounded-full bg-[#3b82f6]/65 pointer-events-none'
              }
            />
          )}
          <span
            className={
              isGold
                ? 'relative w-4 h-4 rounded-full bg-[#050505] border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_12px_rgba(212,175,55,0.55)]'
                : 'relative w-4 h-4 rounded-full bg-[#05080f] border-2 border-[#3b82f6] flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.65)]'
            }
          >
            <span
              className={
                isGold
                  ? 'w-1.5 h-1.5 rounded-full bg-[#D4AF37]'
                  : 'w-1.5 h-1.5 rounded-full bg-[#3b82f6]'
              }
            />
          </span>
        </div>

        <motion.span
          initial={prefersReducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: DURATION_REDUCED_FADE }}
          className={
            isGold
              ? 'font-mono text-xs font-medium tracking-wide text-[#F5E6A8]'
              : 'font-mono text-xs font-medium tracking-wide text-blue-300/90'
          }
        >
          {endLabel}
        </motion.span>
      </div>
    </div>
  );
}

function ExperienceCard({
  item,
  index,
  isGold,
}: {
  item: ExperienceItem;
  index: number;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const delay = index * 0.09;
  const isPlaceholderCert = item.certificateUrl.startsWith('#');

  return (
    <div className="relative pl-7 sm:pl-8">
      <TimelineDot delay={delay} isGold={isGold} />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0, x: 0, y: 0 } : { opacity: 0, x: -30, y: 24 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={VIEWPORT_REVEAL}
        transition={{
          duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.7,
          delay: prefersReducedMotion ? index * 0.05 : delay,
          ease: EASE_PREMIUM,
        }}
      >
        <SpotlightGlassCard className="p-5 sm:p-6" isGold={isGold}>
          {item.tag && (
            <div className="mb-2.5">
              <span
                className={
                  isGold
                    ? 'inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#F5E6A8] bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)]'
                    : 'inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-400/25'
                }
              >
                {item.tag}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                {item.organization}
              </h4>
              <p
                className={
                  isGold
                    ? 'text-xs sm:text-sm font-semibold text-[#D4AF37] mt-0.5'
                    : 'text-xs sm:text-sm font-semibold text-blue-400 mt-0.5'
                }
              >
                {item.role}
              </p>
            </div>

            <div
              className={
                isGold
                  ? 'text-right font-mono text-[11px] text-[#B8B8B8] space-y-0.5'
                  : 'text-right font-mono text-[11px] text-slate-400 space-y-0.5'
              }
            >
              <div className="inline-flex items-center gap-1.5">
                <Calendar
                  className={
                    isGold
                      ? 'w-3 h-3 text-[#D4AF37]'
                      : 'w-3 h-3 text-blue-400'
                  }
                />
                <span>{item.dates}</span>
              </div>
              <div
                className={
                  isGold
                    ? 'flex items-center sm:justify-end gap-1 text-[#B8B8B8]/75'
                    : 'flex items-center sm:justify-end gap-1 text-slate-500'
                }
              >
                <MapPin className="w-3 h-3" />
                <span>{item.location}</span>
              </div>
            </div>
          </div>

          <ul
            className={
              isGold
                ? 'mt-3 space-y-1.5 text-xs sm:text-sm text-[#B8B8B8] leading-relaxed'
                : 'mt-3 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed'
            }
          >
            {item.bullets.map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className={
                    isGold
                      ? 'w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-2 flex-shrink-0'
                      : 'w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0'
                  }
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div
            className={
              isGold
                ? 'mt-4 pt-3.5 border-t border-[rgba(212,175,55,0.16)] flex flex-wrap items-center justify-between gap-3'
                : 'mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3'
            }
          >
            <div className="flex flex-wrap gap-1.5">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className={
                    isGold
                      ? 'px-2.5 py-0.5 rounded-md font-mono text-[11px] text-white bg-[#0A0A0A] border border-[rgba(212,175,55,0.25)]'
                      : 'px-2.5 py-0.5 rounded-md font-mono text-[11px] text-slate-200 bg-[#05080f]/80 border border-white/[0.08]'
                  }
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={item.certificateUrl}
              target={isPlaceholderCert ? undefined : '_blank'}
              rel={isPlaceholderCert ? undefined : 'noopener noreferrer'}
              onClick={
                isPlaceholderCert ? (e) => e.preventDefault() : undefined
              }
              title={
                isPlaceholderCert
                  ? 'Add your certificate link in portfolioData.ts'
                  : 'View internship certificate'
              }
              className={
                isGold
                  ? 'inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#D4AF37] hover:text-[#F5E6A8] transition-colors'
                  : 'inline-flex items-center gap-1 font-mono text-[11px] font-medium text-blue-400 hover:text-blue-300 transition-colors'
              }
            >
              <span>View certificate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </SpotlightGlassCard>
      </motion.div>
    </div>
  );
}

function EducationEntryCard({
  item,
  index,
  isGold,
}: {
  item: EducationItem;
  index: number;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const delay = index * 0.09;

  return (
    <div className="relative pl-7 sm:pl-8">
      <TimelineDot delay={delay} isGold={isGold} />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0, x: 0, y: 0 } : { opacity: 0, x: 30, y: 24 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={VIEWPORT_REVEAL}
        transition={{
          duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.7,
          delay: prefersReducedMotion ? index * 0.05 : delay,
          ease: EASE_PREMIUM,
        }}
      >
        {item.variant === 'main' ? (
          <SpotlightGlassCard className="p-5 sm:p-6" isGold={isGold}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="font-display text-base sm:text-lg font-bold text-white">
                  {item.degree}
                </h4>
                <p
                  className={
                    isGold
                      ? 'text-xs sm:text-sm font-medium text-[#D4AF37] mt-0.5'
                      : 'text-xs sm:text-sm font-medium text-blue-400 mt-0.5'
                  }
                >
                  {item.institution}
                </p>
              </div>
              <span
                className={
                  isGold
                    ? 'px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold text-[#F5E6A8] bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)]'
                    : 'px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold text-blue-300 bg-blue-500/10 border border-blue-400/25'
                }
              >
                {item.score}
              </span>
            </div>

            <div
              className={
                isGold
                  ? 'flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 font-mono text-[11px] text-[#B8B8B8]'
                  : 'flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 font-mono text-[11px] text-slate-400'
              }
            >
              {item.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    className={
                      isGold
                        ? 'w-3 h-3 text-[#D4AF37]'
                        : 'w-3 h-3 text-blue-400'
                    }
                  />
                  {item.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Calendar
                  className={
                    isGold
                      ? 'w-3 h-3 text-[#D4AF37]'
                      : 'w-3 h-3 text-blue-400'
                  }
                />
                {item.period}
              </span>
            </div>

            {item.summary && (
              <p
                className={
                  isGold
                    ? 'mt-3 text-xs sm:text-sm text-[#B8B8B8] leading-relaxed'
                    : 'mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed'
                }
              >
                {item.summary}
              </p>
            )}
          </SpotlightGlassCard>
        ) : (
          <SpotlightGlassCard className="px-4 py-3.5 sm:px-5" isGold={isGold}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-sm font-bold text-white">
                  {item.degree}
                </h4>
                <p
                  className={
                    isGold
                      ? 'text-xs text-[#B8B8B8] mt-0.5'
                      : 'text-xs text-slate-400 mt-0.5'
                  }
                >
                  {item.institution} &bull; {item.period}
                </p>
              </div>
              <span
                className={
                  isGold
                    ? 'font-mono text-xs font-medium text-[#F5E6A8]'
                    : 'font-mono text-xs font-medium text-blue-300'
                }
              >
                {item.score}
              </span>
            </div>
          </SpotlightGlassCard>
        )}
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const { theme } = useTheme();
  const isGold = theme === 'gold';
  const prefersReducedMotion = useAppReducedMotion();

  return (
    <section
      id="experience"
      className={
        isGold
          ? 'relative py-20 md:py-28 bg-[#050505] border-b border-[rgba(212,175,55,0.16)] overflow-hidden'
          : 'relative py-20 md:py-28 bg-[#05080f] border-b border-white/[0.06] overflow-hidden'
      }
    >
      {/* Subtle Dot-Grid Background */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: isGold
            ? 'radial-gradient(rgba(212, 175, 55, 0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        className="pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Soft Ambient Glows */}
      <div
        aria-hidden="true"
        className={
          isGold
            ? 'pointer-events-none absolute top-1/4 -left-24 w-[360px] h-[360px] rounded-full bg-[#D4AF37]/10 blur-[130px]'
            : 'pointer-events-none absolute top-1/4 -left-24 w-[360px] h-[360px] rounded-full bg-blue-600/12 blur-[130px]'
        }
      />
      <div
        aria-hidden="true"
        className={
          isGold
            ? 'pointer-events-none absolute bottom-1/4 -right-24 w-[360px] h-[360px] rounded-full bg-[#D4AF37]/10 blur-[130px]'
            : 'pointer-events-none absolute bottom-1/4 -right-24 w-[360px] h-[360px] rounded-full bg-blue-500/12 blur-[130px]'
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          variants={createStaggerContainer(prefersReducedMotion, 0.1, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="max-w-3xl mb-12 md:mb-14"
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
              03 / Experience &amp; Education
            </motion.span>
          </div>

          <div className="relative inline-block overflow-hidden pb-2 -mb-1">
            <motion.h2
              variants={createMaskedTextVariants(prefersReducedMotion, 0.78)}
              className={
                isGold
                  ? 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-[#F5E6A8] to-[#D4AF37] bg-clip-text text-transparent will-change-transform'
                  : 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent will-change-transform'
              }
            >
              Journey So Far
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
        </motion.div>

        {/* Two-Column Layout (Stacked on Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-start">
          {/* Left Column: Experience */}
          <div>
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center gap-2.5 mb-6"
            >
              <div
                className={
                  isGold
                    ? 'p-2 rounded-xl bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)] text-[#D4AF37]'
                    : 'p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400'
                }
              >
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Experience
              </h3>
            </motion.div>

            <TimelineTrack endLabel="Present" isGold={isGold}>
              <div className="space-y-6">
                {experienceData.map((item, idx) => (
                  <ExperienceCard
                    key={item.id}
                    item={item}
                    index={idx}
                    isGold={isGold}
                  />
                ))}
              </div>
            </TimelineTrack>
          </div>

          {/* Right Column: Education */}
          <div>
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center gap-2.5 mb-6"
            >
              <div
                className={
                  isGold
                    ? 'p-2 rounded-xl bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)] text-[#D4AF37]'
                    : 'p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400'
                }
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Education
              </h3>
            </motion.div>

            <TimelineTrack endLabel="May 2027" isGold={isGold}>
              <div className="space-y-5">
                {educationData.map((item, idx) => (
                  <EducationEntryCard
                    key={item.id}
                    item={item}
                    index={idx}
                    isGold={isGold}
                  />
                ))}
              </div>
            </TimelineTrack>
          </div>
        </div>
      </div>
    </section>
  );
}
