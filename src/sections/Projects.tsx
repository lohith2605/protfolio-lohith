import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData, ProjectItem } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const categories: ('All' | 'MERN / Full Stack' | 'ML / DL')[] = [
  'All',
  'MERN / Full Stack',
  'ML / DL',
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'MERN / Full Stack' | 'ML / DL'
  >('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const handleOpen = (project: ProjectItem) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <SectionHeader
              eyebrow="04 / Featured Projects"
              title="Selected Engineering Work"
              description="Full-stack MERN platforms, interactive campus tools, and predictive ML/DL analytics."
            />
          </div>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-card self-start lg:mb-16"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === 'All'
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-[var(--accent-contrast)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)] shadow-glow -z-0"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpenDetails={handleOpen}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <ProjectModal
          project={selectedProject}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </section>
  );
}
