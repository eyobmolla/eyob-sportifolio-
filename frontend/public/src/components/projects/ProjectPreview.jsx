import { Code2, Layers, Sparkles } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const PREVIEW_ACCENTS = {
  violet: {
    gradient: 'from-violet-600/30 via-indigo-500/15 to-cyan-500/20',
    orbA: 'bg-violet-500/30',
    orbB: 'bg-cyan-400/20',
    tag: 'border-violet-400/30 bg-violet-500/15 text-violet-200',
    icon: Sparkles,
  },
  cyan: {
    gradient: 'from-cyan-500/25 via-blue-500/15 to-violet-500/20',
    orbA: 'bg-cyan-400/25',
    orbB: 'bg-indigo-500/25',
    tag: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-200',
    icon: Layers,
  },
  blue: {
    gradient: 'from-blue-600/30 via-indigo-500/15 to-violet-500/20',
    orbA: 'bg-blue-500/30',
    orbB: 'bg-violet-400/20',
    tag: 'border-blue-400/30 bg-blue-500/15 text-blue-200',
    icon: Code2,
  },
};

const STATUS_BADGE_STYLES = {
  Completed: 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200',
  'In Progress': 'border-amber-400/35 bg-amber-500/20 text-amber-200',
  Concept: 'border-violet-400/35 bg-violet-500/20 text-violet-200',
  Planned: 'border-sky-400/35 bg-sky-500/20 text-sky-200',
};

const STATUS_DOT_STYLES = {
  Completed: 'bg-emerald-400',
  'In Progress': 'bg-amber-400',
  Concept: 'bg-violet-400',
  Planned: 'bg-sky-400',
};

const DEMO_STATUS_STYLES = {
  'Live Demo available': 'border-cyan-400/40 bg-cyan-500/20 text-cyan-200',
  'Walkthrough only': 'border-indigo-400/35 bg-indigo-500/20 text-indigo-200',
  'Coming soon': 'border-white/15 bg-black/45 text-zinc-300',
};

export default function ProjectPreview({ project }) {
  const prefersReducedMotion = useReducedMotion();
  const accent = PREVIEW_ACCENTS[project.accent] || PREVIEW_ACCENTS.violet;
  const Icon = accent.icon;
  const statusClass =
    STATUS_BADGE_STYLES[project.status] || STATUS_BADGE_STYLES['In Progress'];
  const dotClass =
    STATUS_DOT_STYLES[project.status] || STATUS_DOT_STYLES['In Progress'];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#05060f]">
      {project.image ? (
        <>
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className={`h-full w-full object-cover object-center ${
              prefersReducedMotion
                ? ''
                : 'transition-transform duration-500 ease-out group-hover:scale-105'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070812]/80 via-transparent to-transparent"
          />
        </>
      ) : (
        <div
          className={`relative flex h-full w-full flex-col justify-between p-4 sm:p-5 ${
            prefersReducedMotion
              ? ''
              : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
          }`}
        >
          {/* Gradient wash & glowing orbs */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-br ${accent.gradient}`}
          />
          <div
            aria-hidden="true"
            className={`absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl ${accent.orbA}`}
          />
          <div
            aria-hidden="true"
            className={`absolute -bottom-8 -left-8 h-28 w-28 rounded-full blur-2xl ${accent.orbB}`}
          />
          <div
            aria-hidden="true"
            className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-65"
          />

          {/* Top browser-like mockup bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>

            {project.tag && (
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${accent.tag}`}
              >
                {project.tag}
              </span>
            )}
          </div>

          {/* Center stylized visual emblem */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#070812]/80 text-white shadow-[0_0_25px_rgba(139,92,246,0.22)] backdrop-blur-md">
              <Icon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
            </div>
          </div>

          {/* Bottom placeholder tag */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
            <span>Preview Concept</span>
            <span>UI // Ready</span>
          </div>
        </div>
      )}

      {/* Project status badge */}
      <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${statusClass}`}
        >
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          <span>{project.status}</span>
        </span>
      </div>
    </div>
  );
}
