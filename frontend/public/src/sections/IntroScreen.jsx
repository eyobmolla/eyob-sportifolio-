import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import IntroBackground from '../components/ui/IntroBackground.jsx';
import GlowButton from '../components/ui/GlowButton.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

export default function IntroScreen({ onEnter }) {
  const [isExiting, setIsExiting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleEnter = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    onEnter();
  }, [isExiting, onEnter]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter' && event.target?.tagName !== 'BUTTON') {
        handleEnter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleEnter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : {
            staggerChildren: 0.1,
            delayChildren: 0.12,
          },
    },
    exit: prefersReducedMotion
      ? { opacity: 0, transition: { duration: 0.2 } }
      : {
          opacity: 0,
          scale: 0.985,
          y: -14,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-12 sm:px-8"
    >
      <IntroBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Developer workspace status badge */}
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md sm:mb-8"
        >
          <span className="relative flex h-2 w-2">
            {!prefersReducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-300 uppercase sm:text-xs">
            Digital Workspace // Online
          </span>
        </motion.div>

        {/* Main greeting */}
        <motion.p
          variants={itemVariants}
          className="mb-3 font-mono text-xs font-medium tracking-[0.22em] text-cyan-300/90 uppercase sm:mb-4 sm:text-sm sm:tracking-[0.3em]"
        >
          WELCOME TO MY DIGITAL WORLD
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-display mb-4 bg-gradient-to-b from-white via-zinc-100 to-violet-200/85 bg-clip-text text-4xl font-bold tracking-[0.06em] text-transparent uppercase drop-shadow-[0_0_32px_rgba(139,92,246,0.3)] sm:text-6xl md:text-7xl"
        >
          EYOB MOLLA
        </motion.h1>

        {/* Professional title */}
        <motion.div
          variants={itemVariants}
          className="mb-6 flex items-center justify-center gap-3 sm:mb-7 sm:gap-4"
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

        {/* Short introduction */}
        <motion.p
          variants={itemVariants}
          className="mb-10 max-w-xl text-sm leading-relaxed text-zinc-300/90 sm:mb-12 sm:text-base md:text-lg"
        >
          I build modern digital experiences through creative design and technology.
        </motion.p>

        {/* Enter Portfolio CTA */}
        <motion.div variants={itemVariants} className="mb-7 sm:mb-8">
          <GlowButton onClick={handleEnter} disabled={isExiting}>
            ENTER PORTFOLIO
          </GlowButton>
        </motion.div>

        {/* Subtle animated exploration cue */}
        <motion.div
          variants={itemVariants}
          className="animate-hint-float flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-zinc-400 sm:text-xs"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
          <span>Click above or press Enter to explore</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
