import { motion } from 'motion/react';
import ProjectCard from '../components/projects/ProjectCard.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { PROJECTS_DATA } from '../data/projectsData.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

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
      {/* Seamless transition divider from Skills section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      {/* Connected ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -right-24 top-16 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -left-24 bottom-12 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow={PROJECTS_DATA.eyebrow}
          title={PROJECTS_DATA.heading}
          subtitle={PROJECTS_DATA.subtitle}
          className="mb-12 lg:mb-14"
        />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {PROJECTS_DATA.projects.map((project) => (
            <ProjectCard key={project.id} project={project} variants={cardVariants} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
