import { useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
} from 'react-icons/si';
import { IconType } from 'react-icons';
import { BrainCircuit, Code2, Layers, Sparkles, LucideIcon } from 'lucide-react';
import {
  skillsData,
  SkillEntry,
  SkillGroup,
  SkillIconKey,
  SkillLevel,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import {
  createFadeUpVariants,
  createMaskedTextVariants,
  createStaggerContainer,
  DURATION_REDUCED_FADE,
  EASE_PREMIUM,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

const getTechIconMap = (
  isGold: boolean
): Record<
  SkillIconKey,
  {
    Icon: IconType | LucideIcon;
    colorClass: string;
    brandHex: string;
    brandGlow: string;
  }
> => ({
  html5: {
    Icon: SiHtml5,
    colorClass: 'text-[#E34F26]',
    brandHex: '#E34F26',
    brandGlow: 'rgba(227, 79, 38, 0.32)',
  },
  css3: {
    Icon: SiCss,
    colorClass: 'text-[#1572B6]',
    brandHex: '#1572B6',
    brandGlow: 'rgba(21, 114, 182, 0.35)',
  },
  javascript: {
    Icon: SiJavascript,
    colorClass: 'text-[#F7DF1E]',
    brandHex: '#F7DF1E',
    brandGlow: 'rgba(247, 223, 30, 0.28)',
  },
  mongodb: {
    Icon: SiMongodb,
    colorClass: 'text-[#47A248]',
    brandHex: '#47A248',
    brandGlow: 'rgba(71, 162, 72, 0.32)',
  },
  express: {
    Icon: SiExpress,
    colorClass: 'text-white',
    brandHex: '#FFFFFF',
    brandGlow: 'rgba(255, 255, 255, 0.22)',
  },
  react: {
    Icon: SiReact,
    colorClass: 'text-[#61DAFB]',
    brandHex: '#61DAFB',
    brandGlow: 'rgba(97, 218, 251, 0.32)',
  },
  nodejs: {
    Icon: SiNodedotjs,
    colorClass: 'text-[#339933]',
    brandHex: '#339933',
    brandGlow: 'rgba(51, 153, 51, 0.32)',
  },
  aiml: {
    Icon: BrainCircuit,
    colorClass: isGold ? 'text-[#D4AF37]' : 'text-blue-400',
    brandHex: isGold ? '#D4AF37' : '#3b82f6',
    brandGlow: isGold ? 'rgba(212, 175, 55, 0.35)' : 'rgba(59, 130, 246, 0.38)',
  },
});

function TechGlassTile({
  skill,
  index,
  isGold,
}: {
  skill: SkillEntry;
  index: number;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const techIconMap = getTechIconMap(isGold);
  const { Icon, colorClass, brandHex, brandGlow } = techIconMap[skill.icon];
  const isExploring = skill.level === 'exploring';

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const renderAnimatedIcon = () => {
    if (skill.icon === 'react') {
      return (
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="will-change-transform"
        >
          <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${colorClass}`} />
        </motion.div>
      );
    }

    if (skill.icon === 'javascript' || skill.icon === 'html5') {
      return (
        <motion.div
          animate={
            hovered && !prefersReducedMotion
              ? { y: [0, -5, 0] }
              : { y: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="will-change-transform"
        >
          <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${colorClass}`} />
        </motion.div>
      );
    }

    return (
      <motion.div
        animate={
          hovered && !prefersReducedMotion
            ? { rotate: index % 2 === 0 ? -8 : 8 }
            : { rotate: 0 }
        }
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="will-change-transform"
      >
        <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${colorClass}`} />
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.88, y: 28 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={VIEWPORT_REVEAL}
      transition={{
        duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.62,
        delay: prefersReducedMotion ? index * 0.03 : index * 0.06,
        ease: EASE_PREMIUM,
      }}
      className="w-full flex justify-center"
    >
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
        whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          style={{
            borderColor: hovered
              ? brandHex
              : isExploring
                ? isGold
                  ? 'rgba(212, 175, 55, 0.55)'
                  : 'rgba(59, 130, 246, 0.55)'
                : isGold
                  ? 'rgba(212, 175, 55, 0.25)'
                  : 'rgba(148, 163, 184, 0.16)',
            boxShadow: hovered
              ? `0 12px 30px -8px ${brandGlow}, 0 0 18px -4px ${brandGlow}`
              : isExploring
                ? isGold
                  ? '0 0 20px -6px rgba(212, 175, 55, 0.28)'
                  : '0 0 20px -6px rgba(59, 130, 246, 0.35)'
                : '0 10px 26px -16px rgba(0, 0, 0, 0.8)',
          }}
          className={`group relative w-full max-w-[78px] h-[74px] sm:w-[76px] sm:h-[76px] rounded-xl backdrop-blur-xl border p-1.5 flex flex-col items-center justify-center gap-1 overflow-hidden cursor-default select-none will-change-transform ${
            isGold ? 'bg-[#101010]/80' : 'bg-[#0b1220]/70'
          } ${isExploring ? 'border-dashed' : 'border-solid'}`}
        >
          {isExploring && !prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [0.2, 0.65, 0.2] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                boxShadow: isGold
                  ? 'inset 0 0 18px rgba(212, 175, 55, 0.28)'
                  : 'inset 0 0 18px rgba(59, 130, 246, 0.35)',
              }}
              className="pointer-events-none absolute inset-0 rounded-2xl"
            />
          )}

          {/* Cursor-following spotlight inside tile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(110px circle at ${spotlight.x}% ${spotlight.y}%, ${brandGlow}, transparent 72%)`,
            }}
          />

          {isExploring && (
            <span
              className={
                isGold
                  ? 'absolute top-1 right-1 z-10 px-1 py-[1px] rounded-full font-mono text-[7px] uppercase tracking-wider bg-[#D4AF37]/15 border border-[rgba(212,175,55,0.35)] text-[#F5E6A8] leading-none'
                  : 'absolute top-1 right-1 z-10 px-1 py-[1px] rounded-full font-mono text-[7px] uppercase tracking-wider bg-blue-500/15 border border-blue-400/35 text-blue-300 leading-none'
              }
            >
              Exploring
            </span>
          )}

          <div className="relative z-10 flex items-center justify-center">
            {renderAnimatedIcon()}
          </div>

          <span
            className={
              isGold
                ? 'relative z-10 font-mono text-[10px] font-medium text-[#B8B8B8] group-hover:text-white transition-colors text-center leading-tight'
                : 'relative z-10 font-mono text-[10px] font-medium text-slate-300 group-hover:text-white transition-colors text-center leading-tight'
            }
          >
            {skill.name}
          </span>
      </motion.div>
    </motion.div>
  );
}

const cardHeaderIcons: Record<SkillGroup['id'], LucideIcon> = {
  'frontend-foundations': Code2,
  'mern-stack': Layers,
  'exploring-ai-ml': Sparkles,
};

const blueChipStyles: Record<SkillLevel, string> = {
  core: 'border border-blue-400/60 bg-[#0f1a2e]/85 shadow-[0_0_18px_-5px_rgba(59,130,246,0.5)] hover:border-blue-300 hover:shadow-[0_0_24px_-3px_rgba(59,130,246,0.75)]',
  learning:
    'border border-dashed border-blue-400/55 bg-[#05080f]/80 hover:border-blue-300 hover:shadow-[0_0_22px_-4px_rgba(59,130,246,0.55)]',
  exploring:
    'border border-dashed border-sky-400/45 bg-[#05080f]/75 hover:border-sky-300 hover:shadow-[0_0_22px_-4px_rgba(56,189,248,0.55)]',
};

const goldChipStyles: Record<SkillLevel, string> = {
  core: 'border border-[#D4AF37]/60 bg-[#101010]/90 shadow-[0_0_16px_-6px_rgba(212,175,55,0.4)] hover:border-[#F5E6A8] hover:shadow-[0_0_22px_-4px_rgba(212,175,55,0.6)]',
  learning:
    'border border-dashed border-[#D4AF37]/50 bg-[#050505]/85 hover:border-[#F5E6A8] hover:shadow-[0_0_20px_-5px_rgba(212,175,55,0.45)]',
  exploring:
    'border border-dashed border-[#F5E6A8]/45 bg-[#050505]/80 hover:border-[#FFD700] hover:shadow-[0_0_20px_-5px_rgba(212,175,55,0.45)]',
};

function SkillChip({
  skill,
  cardIndex,
  chipIndex,
  isGold,
}: {
  skill: SkillEntry;
  cardIndex: number;
  chipIndex: number;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const techIconMap = getTechIconMap(isGold);
  const { Icon, colorClass } = techIconMap[skill.icon];
  const isExploring = skill.level === 'exploring';
  const chipStyles = isGold ? goldChipStyles : blueChipStyles;

  return (
    <motion.div
      variants={{
        hidden: prefersReducedMotion
          ? { opacity: 0, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.9, y: 16 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
            delay: prefersReducedMotion ? chipIndex * 0.03 : 0.14 + cardIndex * 0.06 + chipIndex * 0.05,
            ease: EASE_PREMIUM,
          },
        },
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
      className={`group/chip relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-shadow duration-200 will-change-transform ${
        isGold ? 'text-white' : 'text-slate-100'
      } ${chipStyles[skill.level]}`}
    >
      {isExploring && !prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.7, 0.25], scale: [0.99, 1.02, 0.99] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className={
            isGold
              ? 'pointer-events-none absolute -inset-[1px] rounded-xl border border-dashed border-[#D4AF37]/60'
              : 'pointer-events-none absolute -inset-[1px] rounded-xl border border-dashed border-blue-400/60'
          }
        />
      )}

      <Icon
        className={`w-4 h-4 flex-shrink-0 relative z-10 ${
          prefersReducedMotion ? '' : 'transition-transform duration-200 group-hover/chip:scale-110 group-hover/chip:-translate-y-0.5'
        } ${colorClass}`}
      />
      <span className="relative z-10">{skill.name}</span>
    </motion.div>
  );
}

function BentoSkillCard({
  group,
  index,
  spanClass,
  isGold,
}: {
  group: SkillGroup;
  index: number;
  spanClass: string;
  isGold: boolean;
}) {
  const prefersReducedMotion = useAppReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const HeaderIcon = cardHeaderIcons[group.id];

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
    <motion.div
      variants={{
        hidden: prefersReducedMotion
          ? { opacity: 0, y: 0, scale: 1 }
          : { opacity: 0, y: 40, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.72,
            delay: prefersReducedMotion ? index * 0.05 : index * 0.12,
            ease: EASE_PREMIUM,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_REVEAL}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={
        isGold
          ? `group/card relative rounded-2xl glass-card glass-card-hover p-6 ${spanClass}`
          : `group/card relative rounded-2xl bg-[#0b1220]/70 backdrop-blur-xl border border-blue-400/15 hover:border-blue-400/40 transition-colors duration-300 p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)] overflow-hidden ${spanClass}`
      }
    >
      {/* Cursor-following spotlight */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: isGold
              ? `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(212, 175, 55, 0.12), transparent 55%)`
              : `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.14), transparent 55%)`,
          }}
        />
      )}

      <div className="relative z-10">
        {/* Card Header */}
        <div
          className={
            isGold
              ? 'flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-[rgba(212,175,55,0.16)]'
              : 'flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-white/[0.07]'
          }
        >
          <motion.div
            variants={{
              hidden: prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: -18 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.6,
                  delay: prefersReducedMotion ? 0 : 0.08 + index * 0.1,
                  ease: EASE_PREMIUM,
                },
              },
            }}
            className="flex items-center gap-3"
          >
            <div
              className={
                isGold
                  ? 'p-2 rounded-xl bg-[#D4AF37]/10 border border-[rgba(212,175,55,0.25)] text-[#D4AF37]'
                  : 'p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400'
              }
            >
              <HeaderIcon
                className={`w-4 h-4 ${
                  prefersReducedMotion ? '' : 'transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-rotate-3'
                }`}
              />
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              {group.title}
            </h3>
          </motion.div>

          {group.tag && (
            <span
              className={
                isGold
                  ? 'px-2.5 py-0.5 rounded-full font-mono text-[11px] text-[#F5E6A8] bg-[#D4AF37]/10 border border-dashed border-[rgba(212,175,55,0.4)]'
                  : 'px-2.5 py-0.5 rounded-full font-mono text-[11px] text-blue-300 bg-blue-500/10 border border-dashed border-blue-400/40'
              }
            >
              {group.tag}
            </span>
          )}
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-3">
          {group.skills.map((skill, sIdx) => (
            <SkillChip
              key={skill.name}
              skill={skill}
              cardIndex={index}
              chipIndex={sIdx}
              isGold={isGold}
            />
          ))}
        </div>

        {/* Optional Note */}
        {group.note && (
          <p
            className={
              isGold
                ? 'mt-4 text-xs sm:text-sm text-[#B8B8B8] leading-relaxed'
                : 'mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed'
            }
          >
            {group.note}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { theme } = useTheme();
  const isGold = theme === 'gold';
  const prefersReducedMotion = useAppReducedMotion();
  const allChips = skillsData.flatMap((g) => g.skills);

  const bentoSpans: Record<SkillGroup['id'], string> = {
    'frontend-foundations': 'md:col-span-1 lg:col-span-4',
    'mern-stack': 'md:col-span-1 lg:col-span-5',
    'exploring-ai-ml': 'md:col-span-2 lg:col-span-3',
  };

  return (
    <section
      id="skills"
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

      {/* Soft Radial Glow */}
      <div
        aria-hidden="true"
        className={
          isGold
            ? 'pointer-events-none absolute -top-24 left-1/3 w-[380px] h-[380px] rounded-full bg-[#D4AF37]/10 blur-[130px]'
            : 'pointer-events-none absolute -top-24 left-1/3 w-[380px] h-[380px] rounded-full bg-blue-600/12 blur-[130px]'
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading matching About Section animation language */}
        <motion.div
          variants={createStaggerContainer(prefersReducedMotion, 0.1, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
          className="max-w-3xl mb-8 md:mb-10"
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
              02 / TECHNICAL SKILLS
            </motion.span>
          </div>

          <div className="relative inline-block overflow-hidden pb-1.5">
            <motion.h2
              variants={createMaskedTextVariants(prefersReducedMotion, 0.78)}
              className={
                isGold
                  ? 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-[#F5E6A8] to-[#D4AF37] bg-clip-text text-transparent will-change-transform'
                  : 'font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent will-change-transform'
              }
            >
              What I Build With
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

          <motion.p
            variants={createFadeUpVariants(prefersReducedMotion, 26, 0.68, 0.98)}
            className={
              isGold
                ? 'mt-4 text-base sm:text-lg text-[#B8B8B8] leading-relaxed'
                : 'mt-4 text-base sm:text-lg text-slate-400 leading-relaxed'
            }
          >
            Where I am right now: strong on the web fundamentals, learning the
            MERN stack, and curious about AI and ML.
          </motion.p>
        </motion.div>

        {/* Legend Above Grid */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{
            duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.55,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: EASE_PREMIUM,
          }}
          className={
            isGold
              ? 'flex flex-wrap items-center gap-4 sm:gap-6 mb-7 text-xs font-mono text-[#B8B8B8]'
              : 'flex flex-wrap items-center gap-4 sm:gap-6 mb-7 text-xs font-mono text-slate-300'
          }
        >
          <div className="inline-flex items-center gap-2">
            <span
              className={
                isGold
                  ? 'w-5 h-3 rounded border border-[#D4AF37]/70 bg-[#101010] shadow-[0_0_10px_rgba(212,175,55,0.45)]'
                  : 'w-5 h-3 rounded border border-blue-400/70 bg-[#0f1a2e] shadow-[0_0_10px_rgba(59,130,246,0.55)]'
              }
            />
            <span>Core = glowing border</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span
              className={
                isGold
                  ? 'w-5 h-3 rounded border border-dashed border-[#D4AF37]/60 bg-[#050505]'
                  : 'w-5 h-3 rounded border border-dashed border-blue-400/60 bg-[#05080f]'
              }
            />
            <span>Learning = dashed</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className={
                isGold
                  ? 'w-5 h-3 rounded border border-dashed border-[#F5E6A8]/70 bg-[#050505]'
                  : 'w-5 h-3 rounded border border-dashed border-sky-400/70 bg-[#05080f]'
              }
            />
            <span>Exploring = pulsing dashed</span>
          </div>
        </motion.div>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {skillsData.map((group, idx) => (
            <BentoSkillCard
              key={group.id}
              group={group}
              index={idx}
              spanClass={bentoSpans[group.id]}
              isGold={isGold}
            />
          ))}
        </div>

        {/* Responsive Glass Tech Icon Row */}
        <div className="mt-10 max-w-4xl mx-auto grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3 justify-items-center">
          {allChips.map((chip, idx) => (
            <TechGlassTile
              key={chip.name}
              skill={chip}
              index={idx}
              isGold={isGold}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
