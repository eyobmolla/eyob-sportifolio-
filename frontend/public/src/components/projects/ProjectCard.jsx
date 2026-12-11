import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { isValidProjectUrl } from '../../data/projectsData.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import TechIcon from '../skills/TechIcon.jsx';
import ProjectPreview from './ProjectPreview.jsx';

function GitHubIcon({ className }) {
  return <TechIcon iconKey="github" className={className} />;
}

const CARD_ACCENTS = {
  violet: 'group-hover:from-violet-500/55 group-hover:via-indigo-400/30 group-hover:to-cyan-400/45',
  cyan: 'group-hover:from-cyan-400/55 group-hover:via-blue-500/30 group-hover:to-violet-500/45',
  blue: 'group-hover:from-blue-400/55 group-hover:via-indigo-400/30 group-hover:to-violet-500/45',
};

function ProjectActionLink({ href, label, icon: Icon, primary = false }) {
  const isAvailable = isValidProjectUrl(href);

  if (isAvailable) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 ${
          primary
            ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/70 hover:bg-cyan-500/20 hover:text-white'
            : 'border-white/15 bg-white/[0.04] text-zinc-200 hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white'
        }`}
      >
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      title={`${label} link not yet available`}
      className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 text-xs font-medium text-zinc-500"
    >
      <Icon className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
      <span>{label}</span>
      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
        Soon
      </span>
    </span>
  );
}

export default function ProjectCard({ project, variants }) {
  const prefersReducedMotion = useReducedMotion();
  const borderAccent = CARD_ACCENTS[project.accent] || CARD_ACCENTS.violet;

  return (
    <motion.article
      variants={variants}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative flex h-full flex-col rounded-2xl p-[1px]"
    >
      {/* Gradient border shell */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-white/10 transition-colors duration-300 ${borderAccent}`}
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#070812]/95 backdrop-blur-xl">
        <ProjectPreview project={project} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display mb-2.5 text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-200 sm:text-xl">
            {project.name}
          </h3>

          <p className="mb-5 text-sm leading-relaxed text-zinc-300/85">
            {project.description}
          </p>

          <ul aria-label="Technologies used" className="mb-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-2.5 border-t border-white/10 pt-4">
            <ProjectActionLink href={project.githubUrl} label="GitHub" icon={GitHubIcon} />
            <ProjectActionLink
              href={project.liveUrl}
              label="Live Demo"
              icon={ExternalLink}
              primary
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
