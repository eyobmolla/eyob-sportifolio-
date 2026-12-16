import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import TechIcon from './TechIcon.jsx';

const CARD_ACCENTS = {
  cyan: {
    hoverBorder: 'group-hover:border-cyan-400/45',
    iconShell: 'border-cyan-400/20 bg-cyan-500/10 text-cyan-300 group-hover:border-cyan-400/50',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
  },
  violet: {
    hoverBorder: 'group-hover:border-violet-400/45',
    iconShell: 'border-violet-400/20 bg-violet-500/10 text-violet-300 group-hover:border-violet-400/50',
    glow: 'from-violet-500/15 via-transparent to-transparent',
  },
  indigo: {
    hoverBorder: 'group-hover:border-indigo-400/45',
    iconShell: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-300 group-hover:border-indigo-400/50',
    glow: 'from-indigo-500/15 via-transparent to-transparent',
  },
  blue: {
    hoverBorder: 'group-hover:border-blue-400/45',
    iconShell: 'border-blue-400/20 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/50',
    glow: 'from-blue-500/15 via-transparent to-transparent',
  },
};

export default function SkillCard({ skill, accent = 'violet', variants }) {
  const prefersReducedMotion = useReducedMotion();
  const styles = CARD_ACCENTS[accent] || CARD_ACCENTS.violet;

  return (
    <motion.div
      variants={variants}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ type: 'spring', stiffness: 340, damping: 24 }}
      className={`group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-[#0b0c19]/80 px-2.5 py-3 text-center backdrop-blur-md transition-colors duration-300 ${styles.hoverBorder}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div
        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300 ${
          prefersReducedMotion ? '' : 'group-hover:scale-110 group-hover:-rotate-3'
        } ${styles.iconShell}`}
      >
        <TechIcon
          iconKey={skill.iconKey}
          iconUrl={skill.iconUrl}
          name={skill.name}
          className="h-5 w-5"
        />
      </div>

      <span className="relative z-10 text-xs font-medium tracking-wide text-zinc-200 transition-colors duration-300 group-hover:text-white">
        {skill.name}
      </span>
    </motion.div>
  );
}
