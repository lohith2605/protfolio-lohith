import { motion, useReducedMotion } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  Wrench,
  Binary,
  LucideIcon,
} from 'lucide-react';
import { skillsData, SkillGroup } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import { useTilt } from '../hooks/useTilt';

const iconMap: Record<SkillGroup['id'], LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  dsa: Binary,
};

function SkillGroupCard({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { tilt, handlers } = useTilt(4);
  const Icon = iconMap[group.id];

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 22 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...handlers}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className={`group relative rounded-2xl glass-card glass-card-hover p-6 flex flex-col will-change-transform ${
        index === skillsData.length - 1 && skillsData.length % 3 === 2
          ? 'md:col-span-2 lg:col-span-2'
          : ''
      }`}
    >
      {/* Category Header */}
      <div className="flex items-center gap-3.5 pb-4 mb-5 border-b border-[var(--border)]">
        <div className="p-2.5 rounded-xl bg-[var(--glow-soft)] border border-[var(--border-accent)] text-[var(--accent)] group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--text)]">
            {group.title}
          </h3>
          <p className="text-xs text-[var(--muted)]">{group.subtitle}</p>
        </div>
      </div>

      {/* Animated Skill Chips + Bars */}
      <div
        className={`grid gap-3.5 mt-auto ${
          index === skillsData.length - 1 && skillsData.length % 3 === 2
            ? 'grid-cols-1 sm:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        {group.skills.map((skill, sIdx) => (
          <div
            key={skill.name}
            className="p-3 rounded-xl bg-[var(--surface)]/80 border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-sm font-semibold text-[var(--text)]">
                {skill.name}
              </span>
              <span className="font-mono text-[11px] text-[var(--accent)]">
                {skill.level}%
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-[var(--bg)] overflow-hidden mb-1.5">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { scaleX: skill.level / 100 }
                    : { scaleX: 0 }
                }
                whileInView={{ scaleX: skill.level / 100 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.75,
                  delay: 0.12 + sIdx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'left',
                  background:
                    'linear-gradient(90deg, var(--accent-secondary), var(--accent))',
                }}
                className="h-full w-full rounded-full"
              />
            </div>

            <p className="text-[11px] text-[var(--muted)]">{skill.context}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="02 / Technical Skills"
          title="Core Stack & Problem Solving"
          description="Organized across full-stack web engineering, databases, developer tooling, and algorithmic problem solving in Java."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group, idx) => (
            <SkillGroupCard key={group.id} group={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
