import { Target } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function AboutNarrative({
  introduction,
  additionalParagraph,
  careerGoalLabel,
  careerGoal,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      }
      className="flex flex-col space-y-5 text-center lg:text-left"
    >
      <p className="text-base leading-relaxed font-medium text-zinc-100 sm:text-lg">
        {introduction}
      </p>

      <p className="text-sm leading-relaxed text-zinc-300/90 sm:text-base">
        {additionalParagraph}
      </p>

      {/* Highlighted career goal callout */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.08] via-[#080914]/90 to-cyan-500/[0.06] p-5 text-left backdrop-blur-md sm:p-6">
        <div
          aria-hidden="true"
          className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-violet-400 via-indigo-400 to-cyan-400"
        />

        <div className="mb-2.5 flex items-center gap-2.5 pl-2">
          <Target className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
            {careerGoalLabel}
          </span>
        </div>

        <p className="pl-2 text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
          {careerGoal}
        </p>
      </div>
    </motion.div>
  );
}
