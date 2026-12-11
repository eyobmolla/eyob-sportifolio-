import { ArrowRight, Mail, X } from 'lucide-react';
import { motion } from 'motion/react';
import GlowButton from '../ui/GlowButton.jsx';
import HeroMeta from './HeroMeta.jsx';

export default function HeroContent({
  data,
  onViewProjects,
  onContact,
  navigationNotice,
  onDismissNotice,
  itemVariants,
}) {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      {/* Small introduction */}
      <motion.p
        variants={itemVariants}
        className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.26em] text-cyan-300 uppercase sm:text-sm"
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        <span>{data.greeting}</span>
      </motion.p>

      {/* Name */}
      <motion.h1
        variants={itemVariants}
        className="font-display mb-3 bg-gradient-to-r from-white via-zinc-100 to-violet-200 bg-clip-text text-4xl font-bold tracking-[0.04em] text-transparent uppercase drop-shadow-[0_0_30px_rgba(139,92,246,0.28)] sm:text-6xl xl:text-7xl"
      >
        {data.name}
      </motion.h1>

      {/* Professional title */}
      <motion.div
        variants={itemVariants}
        className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
      >
        <span
          aria-hidden="true"
          className="hidden h-px w-10 bg-gradient-to-r from-violet-400 to-cyan-400 sm:block"
        />
        <h2 className="text-sm font-semibold tracking-[0.22em] text-violet-300 uppercase sm:text-base md:text-lg">
          {data.title}
        </h2>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="mb-7 max-w-xl text-sm leading-relaxed text-zinc-300/90 sm:text-base md:text-lg"
      >
        {data.description}
      </motion.p>

      {/* Location & Availability */}
      <motion.div variants={itemVariants} className="mb-9 w-full">
        <HeroMeta location={data.location} availability={data.availability} />
      </motion.div>

      {/* Primary CTA buttons */}
      <motion.div
        variants={itemVariants}
        className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center"
      >
        <GlowButton
          variant="primary"
          onClick={onViewProjects}
          className="w-full sm:w-auto"
          icon={
            <ArrowRight
              aria-hidden="true"
              className="relative z-10 h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1"
            />
          }
        >
          {data.actions.projects.label}
        </GlowButton>

        <GlowButton
          variant="secondary"
          onClick={onContact}
          className="w-full sm:w-auto"
          icon={
            <Mail
              aria-hidden="true"
              className="relative z-10 h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:scale-110"
            />
          }
        >
          {data.actions.contact.label}
        </GlowButton>
      </motion.div>

      {/* Safe placeholder target feedback when navigating before Projects/Contact exist */}
      {navigationNotice && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 inline-flex items-center gap-3 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.08] px-4 py-2 text-xs text-cyan-200 backdrop-blur-md"
        >
          <span>{navigationNotice}</span>
          <button
            type="button"
            onClick={onDismissNotice}
            aria-label="Dismiss navigation message"
            className="cursor-pointer rounded p-0.5 text-cyan-300/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
