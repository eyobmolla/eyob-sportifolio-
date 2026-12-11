import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

function DefaultArrowIcon() {
  return (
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
  );
}

export default function GlowButton({
  children,
  onClick,
  disabled = false,
  type = 'button',
  variant = 'primary',
  icon,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const isPrimary = variant === 'primary';
  const renderedIcon = icon === undefined ? <DefaultArrowIcon /> : icon;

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
        className={
          isPrimary
            ? 'absolute -inset-1 rounded-full bg-gradient-to-r from-violet-600/50 via-indigo-500/45 to-cyan-500/50 opacity-60 blur-lg transition-opacity duration-300 group-hover:opacity-100'
            : 'absolute -inset-1 rounded-full bg-gradient-to-r from-violet-600/35 via-indigo-500/30 to-cyan-500/35 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-75'
        }
      />

      {/* Border shell */}
      <span
        aria-hidden="true"
        className={
          isPrimary
            ? 'absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 opacity-85 transition-opacity duration-300 group-hover:opacity-100'
            : 'absolute inset-0 rounded-full bg-gradient-to-r from-white/20 via-violet-400/35 to-cyan-400/35 opacity-80 transition-opacity duration-300 group-hover:from-violet-400/80 group-hover:via-indigo-400/80 group-hover:to-cyan-400/80 group-hover:opacity-100'
        }
      />

      {/* Inner glass pill surface */}
      <span
        className={`relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md transition-colors duration-300 sm:px-8 sm:py-4 sm:text-sm ${
          isPrimary
            ? 'bg-[#090913]/95 group-hover:bg-[#0e0f1e]/90'
            : 'bg-[#070811]/95 text-zinc-100 group-hover:bg-[#0d0f1d]/90'
        }`}
      >
        {/* Subtle hover sheen */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
        )}

        <span className="relative z-10">{children}</span>
        {renderedIcon}
      </span>
    </motion.button>
  );
}
