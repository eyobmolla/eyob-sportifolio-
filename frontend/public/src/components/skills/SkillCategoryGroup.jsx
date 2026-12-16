import { Database, LayoutGrid, Server, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import SkillCard from './SkillCard.jsx';

const CATEGORY_ICONS = {
  frontend: LayoutGrid,
  backend: Server,
  database: Database,
  tools: Wrench,
};

const CATEGORY_ACCENTS = {
  cyan: {
    border: 'from-cyan-400/35 via-white/10 to-violet-500/25',
    badge: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
    dot: 'bg-cyan-400',
  },
  violet: {
    border: 'from-violet-500/35 via-white/10 to-cyan-400/25',
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    dot: 'bg-violet-400',
  },
  indigo: {
    border: 'from-indigo-400/35 via-white/10 to-blue-500/25',
    badge: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300',
    dot: 'bg-indigo-400',
  },
  blue: {
    border: 'from-blue-400/35 via-white/10 to-violet-500/25',
    badge: 'border-blue-400/25 bg-blue-500/10 text-blue-300',
    dot: 'bg-blue-400',
  },
};

export default function SkillCategoryGroup({ category, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = CATEGORY_ICONS[category.icon] || LayoutGrid;
  const accent = CATEGORY_ACCENTS[category.accent] || CATEGORY_ACCENTS.violet;

  const containerVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.06,
            delayChildren: 0.08,
          },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const gridColsClass =
    category.skills.length <= 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3';

  return (
    <motion.section
      aria-labelledby={`category-${category.id}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={`relative h-full rounded-2xl p-[1px] ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accent.border} opacity-80`}
      />

      <div className="relative flex h-full flex-col rounded-2xl bg-[#070812]/90 p-4 backdrop-blur-xl sm:p-5">
        <div className="mb-3.5 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-3">
            <div
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${accent.badge}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3
              id={`category-${category.id}`}
              className="font-display text-base font-semibold tracking-tight text-white sm:text-lg"
            >
              {category.title}
            </h3>
          </div>

          <span
            aria-label={`${category.skills.length} items`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
            <span>{String(category.skills.length).padStart(2, '0')}</span>
          </span>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(108px,1fr))] gap-2.5">
          {category.skills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              accent={category.accent}
              variants={itemVariants}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
