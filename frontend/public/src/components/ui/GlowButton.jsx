import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function GlowButton({
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={prefersReducedMotion || disabled ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className={`group relative inline-flex cursor-pointer items-center justify-center rounded-full p-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030307] disabled:cursor-default disabled:opacity-70 ${className}`}
    >
      {/* Ambient outer gradient aura */}
      <span
        aria-hidden="true"
        className="absolute -inset-1 rounded-full bg-gradient-to-r from-violet-600/50 via-indigo-500/45 to-cyan-500/50 opacity-60 blur-lg transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Gradient border shell */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Inner glass pill surface */}
      <span className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#090913]/95 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md transition-colors duration-300 group-hover:bg-[#0e0f1e]/90 sm:px-9 sm:py-4 sm:text-sm">
        {/* Subtle hover sheen */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
        )}

        <span className="relative z-10">{children}</span>

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="relative z-10 h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path
            d="M4.5 10H15.5M15.5 10L10.75 5.25M15.5 10L10.75 14.75"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.button>
  );
}
