import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      }
      className={`flex flex-col ${
        isCentered ? 'items-center text-center' : 'items-center text-center lg:items-start lg:text-left'
      } ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.26em] text-cyan-300/90 uppercase sm:text-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <span>{eyebrow}</span>
        </p>
      )}

      <h2 className="font-display bg-gradient-to-r from-white via-zinc-100 to-violet-200 bg-clip-text text-3xl font-bold tracking-[0.06em] text-transparent uppercase sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <div
        aria-hidden="true"
        className="mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400"
      />

      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300/90 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
