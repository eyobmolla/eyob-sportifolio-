import { Database, LayoutGrid, Server, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const ICON_MAP = {
  frontend: LayoutGrid,
  backend: Server,
  database: Database,
  learning: Sparkles,
};

const ACCENT_STYLES = {
  cyan: {
    borderHover: 'group-hover:from-cyan-400/55 group-hover:via-blue-500/30 group-hover:to-violet-500/45',
    iconBox: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300 group-hover:border-cyan-400/50',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
    dot: 'bg-cyan-400',
  },
  violet: {
    borderHover: 'group-hover:from-violet-500/55 group-hover:via-indigo-400/30 group-hover:to-cyan-400/45',
    iconBox: 'border-violet-400/25 bg-violet-500/10 text-violet-300 group-hover:border-violet-400/50',
    glow: 'from-violet-500/15 via-transparent to-transparent',
    dot: 'bg-violet-400',
  },
  indigo: {
    borderHover: 'group-hover:from-indigo-400/55 group-hover:via-violet-500/30 group-hover:to-blue-400/45',
    iconBox: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300 group-hover:border-indigo-400/50',
    glow: 'from-indigo-500/15 via-transparent to-transparent',
    dot: 'bg-indigo-400',
  },
  blue: {
    borderHover: 'group-hover:from-blue-400/55 group-hover:via-cyan-400/30 group-hover:to-violet-500/45',
    iconBox: 'border-blue-400/25 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/50',
    glow: 'from-blue-500/15 via-transparent to-transparent',
    dot: 'bg-blue-400',
  },
};

export default function AboutCard({ card, variants }) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[card.icon] || LayoutGrid;
  const accent = ACCENT_STYLES[card.accent] || ACCENT_STYLES.violet;

  return (
    <motion.article
      variants={variants}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative h-full rounded-2xl p-[1px]"
    >
      {/* Subtle animated gradient border shell */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-white/10 transition-colors duration-300 ${accent.borderHover}`}
      />

      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#070812]/90 p-5 backdrop-blur-xl sm:p-6">
        {/* Corner hover radial wash */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between">
            <div
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                prefersReducedMotion ? '' : 'group-hover:scale-105'
              } ${accent.iconBox}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>

            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${accent.dot}`}
            />
          </div>

          <h3 className="font-display mb-2 text-base font-semibold tracking-tight text-white sm:text-lg">
            {card.title}
          </h3>

          <p className="text-sm leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
            {card.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
