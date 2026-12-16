import { useEffect } from 'react';
import { BookOpen, CheckCircle2, ExternalLink, Lightbulb, Target, UserCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { isValidProjectUrl } from '../../data/projectsData.js';
import TechIcon from '../skills/TechIcon.jsx';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#070812] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#070812]/95 px-6 py-4 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.tag && (
                  <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-violet-200 uppercase">
                    {project.tag}
                  </span>
                )}
                <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                  {project.status}
                </span>
                {project.demoStatus && (
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                    {project.demoStatus}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              {project.image && (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#05060f]">
                  <img
                    src={project.image}
                    alt={`${project.name} mockup`}
                    className="aspect-[16/9] w-full object-cover object-center"
                  />
                </div>
              )}

              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.role && (
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200">
                  <UserCheck className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>
                    <strong className="font-mono text-xs uppercase text-zinc-400">Role:</strong>{' '}
                    {project.role}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.problem && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-rose-300 uppercase">
                      <Target className="h-4 w-4" aria-hidden="true" />
                      <span>Problem</span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-300">{project.problem}</p>
                  </div>
                )}
                {project.solution && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300 uppercase">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Solution</span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-300">{project.solution}</p>
                  </div>
                )}
              </div>

              {project.lessonsLearned && (
                <div className="rounded-2xl border border-violet-400/25 bg-violet-500/[0.08] p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-violet-200 uppercase">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <span>Lessons Learned</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">{project.lessonsLearned}</p>
                </div>
              )}

              <div>
                <p className="mb-2.5 flex items-center gap-2 font-mono text-xs text-zinc-400 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>Tech Stack</span>
                </p>
                <ul className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {isValidProjectUrl(project.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase transition-colors hover:bg-cyan-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}

                {isValidProjectUrl(project.githubUrl) && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-semibold text-zinc-200 uppercase transition-colors hover:border-violet-400/50 hover:bg-violet-500/15"
                  >
                    <TechIcon iconKey="github" className="h-3.5 w-3.5" />
                    <span>View GitHub</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
