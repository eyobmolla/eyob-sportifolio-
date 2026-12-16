import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import IntroBackground from '../components/ui/IntroBackground.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const INTRO_DURATION_MS = 2200;

export default function IntroScreen({ onEnter }) {
  const [isExiting, setIsExiting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleContinue = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    onEnter();
  }, [isExiting, onEnter]);

  useEffect(() => {
    const timer = window.setTimeout(
      handleContinue,
      prefersReducedMotion ? 400 : INTRO_DURATION_MS
    );
    return () => window.clearTimeout(timer);
  }, [handleContinue, prefersReducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === 'Escape') {
        handleContinue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleContinue]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : {
            staggerChildren: 0.12,
            delayChildren: 0.1,
          },
    },
    exit: prefersReducedMotion
      ? { opacity: 0, transition: { duration: 0.2 } }
      : {
          opacity: 0,
          scale: 0.97,
          y: -16,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.section
      aria-label="Welcome screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-5 py-10 sm:px-8 sm:py-12"
    >
      <IntroBackground />

      <div aria-hidden="true" className="h-8" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-display mb-4 bg-gradient-to-b from-white via-zinc-100 to-violet-200/85 bg-clip-text text-4xl font-bold tracking-[0.06em] text-transparent uppercase drop-shadow-[0_0_32px_rgba(139,92,246,0.3)] sm:text-6xl md:text-7xl"
        >
          EYOB MOLLA
        </motion.h1>

        {/* Role */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <span
            aria-hidden="true"
            className="hidden h-px w-10 bg-gradient-to-r from-transparent to-violet-400/70 sm:block md:w-14"
          />
          <h2 className="text-sm font-semibold tracking-[0.22em] text-violet-300 uppercase sm:text-base sm:tracking-[0.28em] md:text-lg">
            FULL-STACK DEVELOPER
          </h2>
          <span
            aria-hidden="true"
            className="hidden h-px w-10 bg-gradient-to-l from-transparent to-blue-400/70 sm:block md:w-14"
          />
        </motion.div>
      </div>

      {/* Small bottom Skip button */}
      <motion.div variants={itemVariants} className="relative z-10">
        <button
          type="button"
          onClick={handleContinue}
          disabled={isExiting}
          aria-label="Skip intro and go directly to portfolio"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase backdrop-blur-md transition-colors hover:border-cyan-400/45 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 disabled:opacity-50"
        >
          <span>Skip</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </motion.div>
    </motion.section>
  );
}
