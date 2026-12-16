import { useState } from 'react';
import { AlertCircle, FolderOpen, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import ProjectDetailModal from '../components/projects/ProjectDetailModal.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { portfolio, loading, error } = usePortfolio();
  const projectsData = portfolio.projects;
  const projectsList = projectsData?.projects || [];
  const [selectedProject, setSelectedProject] = useState(null);

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { staggerChildren: 0.1, delayChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id={SECTION_IDS.PROJECTS}
      aria-label="Featured Projects section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -right-24 top-16 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -left-24 bottom-12 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow={projectsData.eyebrow}
          title={projectsData.heading}
          subtitle={projectsData.subtitle}
          className="mb-12 lg:mb-14"
        />

        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] py-16 font-mono text-sm text-zinc-400">
            <Loader2 className="h-5 w-5 animate-spin text-cyan-400" aria-hidden="true" />
            <span>Loading projects from database...</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex items-center justify-center gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-6 py-12 text-center text-sm text-rose-200"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : projectsList.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
            <FolderOpen className="h-8 w-8 text-zinc-500" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-white">No projects published yet</h3>
            <p className="max-w-md text-sm text-zinc-400">
              Projects added in the Admin CMS will appear here automatically.
            </p>
          </div>
        ) : (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {projectsList.map((project) => (
              <ProjectCard
                key={project.id || project._id}
                project={project}
                variants={cardVariants}
                onOpenDetails={setSelectedProject}
              />
            ))}
          </motion.div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
