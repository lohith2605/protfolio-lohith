import { useState, MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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

const techIconMap: Record<
  SkillIconKey,
  { Icon: IconType | LucideIcon; colorClass: string }
> = {
  html5: { Icon: SiHtml5, colorClass: 'text-orange-400' },
  css3: { Icon: SiCss, colorClass: 'text-sky-400' },
  javascript: { Icon: SiJavascript, colorClass: 'text-amber-300' },
  mongodb: { Icon: SiMongodb, colorClass: 'text-emerald-400' },
  express: { Icon: SiExpress, colorClass: 'text-slate-200' },
  react: { Icon: SiReact, colorClass: 'text-cyan-400' },
  nodejs: { Icon: SiNodedotjs, colorClass: 'text-green-400' },
  aiml: { Icon: BrainCircuit, colorClass: 'text-blue-400' },
};

const cardHeaderIcons: Record<SkillGroup['id'], LucideIcon> = {
  'frontend-foundations': Code2,
  'mern-stack': Layers,
  'exploring-ai-ml': Sparkles,
};

const levelChipStyles: Record<SkillLevel, string> = {
  core: 'border border-blue-400/60 bg-[#0f1a2e]/85 shadow-[0_0_18px_-5px_rgba(59,130,246,0.5)] hover:border-blue-300 hover:shadow-[0_0_24px_-3px_rgba(59,130,246,0.75)]',
  learning:
    'border border-dashed border-blue-400/55 bg-[#05080f]/80 hover:border-blue-300 hover:shadow-[0_0_22px_-4px_rgba(59,130,246,0.55)]',
  exploring:
    'border border-dashed border-sky-400/45 bg-[#05080f]/75 hover:border-sky-300 hover:shadow-[0_0_22px_-4px_rgba(56,189,248,0.55)]',
};

function SkillChip({
  skill,
  cardIndex,
  chipIndex,
}: {
  skill: SkillEntry;
  cardIndex: number;
  chipIndex: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { Icon, colorClass } = techIconMap[skill.icon];
  const isExploring = skill.level === 'exploring';

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.88, y: 10 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
      transition={{
        duration: 0.42,
        delay: 0.16 + cardIndex * 0.08 + chipIndex * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-100 transition-shadow duration-200 will-change-transform ${levelChipStyles[skill.level]}`}
    >
      {/* Subtle pulse aura for Exploring chips */}
      {isExploring && !prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.7, 0.25], scale: [0.99, 1.02, 0.99] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-[1px] rounded-xl border border-dashed border-blue-400/60"
        />
      )}

      <Icon className={`w-4 h-4 flex-shrink-0 relative z-10 ${colorClass}`} />
      <span className="relative z-10">{skill.name}</span>
    </motion.div>
  );
}

function BentoSkillCard({
  group,
  index,
  spanClass,
}: {
  group: SkillGroup;
  index: number;
  spanClass: string;
}) {
  const prefersReducedMotion = useReducedMotion();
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
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: 0.1 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={`relative rounded-2xl bg-[#0b1220]/70 backdrop-blur-xl border border-blue-400/15 hover:border-blue-400/40 transition-colors duration-300 p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)] overflow-hidden ${spanClass}`}
    >
      {/* Cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(59, 130, 246, 0.14), transparent 55%)`,
        }}
      />

      <div className="relative z-10">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400">
              <HeaderIcon className="w-4 h-4" />
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              {group.title}
            </h3>
          </div>

          {group.tag && (
            <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] text-blue-300 bg-blue-500/10 border border-dashed border-blue-400/40">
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
            />
          ))}
        </div>

        {/* Optional Note */}
        {group.note && (
          <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
            {group.note}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const allChips = skillsData.flatMap((g) => g.skills);

  const bentoSpans: Record<SkillGroup['id'], string> = {
    'frontend-foundations': 'md:col-span-1 lg:col-span-4',
    'mern-stack': 'md:col-span-1 lg:col-span-5',
    'exploring-ai-ml': 'md:col-span-2 lg:col-span-3',
  };

  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 bg-[#05080f] border-b border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Dot-Grid Background */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        className="pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Soft Blue Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[380px] h-[380px] rounded-full bg-blue-600/12 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading matching About Section animation language */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-8 md:mb-10"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-[1px] w-6 bg-blue-500" aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              02 / TECHNICAL SKILLS
            </span>
          </div>

          <div className="relative inline-block overflow-hidden pb-1.5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] bg-gradient-to-r from-white via-blue-300 to-blue-500 bg-clip-text text-transparent">
              What I Build With
            </h2>
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-120%' }}
                whileInView={{ x: '140%' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 1.3,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]"
              />
            )}
          </div>

          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'left' }}
            className="h-[2px] w-28 mt-2.5 rounded-full bg-gradient-to-r from-blue-500 via-blue-400 to-transparent"
          />

          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Where I am right now: strong on the web fundamentals, learning the
            MERN stack, and curious about AI and ML.
          </p>
        </motion.div>

        {/* Legend Above Grid */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-wrap items-center gap-4 sm:gap-6 mb-7 text-xs font-mono text-slate-300"
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-5 h-3 rounded border border-blue-400/70 bg-[#0f1a2e] shadow-[0_0_10px_rgba(59,130,246,0.55)]" />
            <span>Core = glowing border</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="w-5 h-3 rounded border border-dashed border-blue-400/60 bg-[#05080f]" />
            <span>Learning = dashed</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-5 h-3 rounded border border-dashed border-sky-400/70 bg-[#05080f]"
            />
            <span>Exploring = pulsing dashed</span>
          </div>
        </motion.div>

        {/* Responsive Bento Grid with items-start (content-sized cards, single column on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {skillsData.map((group, idx) => (
            <BentoSkillCard
              key={group.id}
              group={group}
              index={idx}
              spanClass={bentoSpans[group.id]}
            />
          ))}
        </div>

        {/* Subtle Slow Tech-Logo Marquee Under Grid */}
        <div className="mt-12 relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-6">
              {allChips.map((chip) => {
                const { Icon, colorClass } = techIconMap[chip.icon];
                return (
                  <div
                    key={chip.name}
                    className="inline-flex items-center gap-2 text-xs font-mono text-slate-400"
                  >
                    <Icon className={`w-4 h-4 ${colorClass}`} />
                    <span>{chip.name}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="flex items-center gap-10 w-max will-change-transform"
            >
              {[...allChips, ...allChips].map((chip, idx) => {
                const { Icon, colorClass } = techIconMap[chip.icon];
                return (
                  <div
                    key={`${chip.name}-${idx}`}
                    className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#0b1220]/50 border border-white/[0.06] text-xs font-mono text-slate-300"
                  >
                    <Icon className={`w-3.5 h-3.5 ${colorClass}`} />
                    <span>{chip.name}</span>
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
