import { Code2, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function ProfileVisual({
  imageSrc = null,
  imageAlt = 'Eyob Molla — Full-Stack Developer',
  name,
  role,
  location,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.25 }
          : { duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
      }
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px]"
    >
      {/* Ambient outer aura */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-500/25 blur-2xl"
      />

      {/* Gradient cyber-frame */}
      <div className="relative rounded-3xl bg-gradient-to-br from-violet-500/45 via-[var(--border-subtle)] to-cyan-400/45 p-[1px] shadow-[0_0_50px_rgba(139,92,246,0.18)]">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--bg-surface)] backdrop-blur-xl">
          {/* Top developer window bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                developer.profile
              </span>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-violet-400/70" />
              <span className="h-2 w-2 rounded-full bg-indigo-400/70" />
              <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
            </div>
          </div>

          {/* Visual slot: swaps seamlessly to an <img> when imageSrc is provided */}
          {imageSrc ? (
            <div className="relative aspect-[4/4.3] w-full overflow-hidden">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070812] via-transparent to-transparent opacity-70"
              />
            </div>
          ) : (
            <div className="relative flex min-h-[360px] w-full flex-col justify-between gap-4 overflow-hidden p-5 sm:min-h-[410px] sm:p-6">
              {/* Subtle internal grid */}
              <div
                aria-hidden="true"
                className="bg-workspace-grid mask-radial-fade pointer-events-none absolute inset-0 opacity-60"
              />

              {/* Top tag */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-violet-200 uppercase">
                  Profile Visual
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-300/80 uppercase">
                  ETH // DEV
                </span>
              </div>

              {/* Center holographic emblem */}
              <div className="relative z-10 my-4 flex items-center justify-center">
                <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
                  {/* Outer rotating ring */}
                  <div
                    aria-hidden="true"
                    className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-violet-400/40"
                  />
                  {/* Inner counter-glow ring */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 rounded-full border border-cyan-400/35 bg-gradient-to-br from-violet-500/15 via-transparent to-cyan-500/15 shadow-[inset_0_0_24px_rgba(56,189,248,0.16)]"
                  />
                  {/* Core developer badge */}
                  <div className="relative flex flex-col items-center gap-1 text-center">
                    <Code2 className="h-7 w-7 text-cyan-300 sm:h-8 sm:w-8" aria-hidden="true" />
                    <span className="font-display bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-lg font-bold tracking-[0.14em] text-transparent sm:text-xl">
                      EM
                    </span>
                  </div>
                </div>
              </div>

              {/* Structured developer identity snippet (verified facts only) */}
              <div className="relative z-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)] backdrop-blur-md sm:p-4 sm:text-xs">
                <div className="text-zinc-500">{'// digital workspace identity'}</div>
                <div>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-cyan-300">developer</span>{' '}
                  <span className="text-zinc-400">=</span> {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">name:</span>{' '}
                  <span className="text-emerald-300">&quot;{name}&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">role:</span>{' '}
                  <span className="text-emerald-300">&quot;{role}&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">location:</span>{' '}
                  <span className="text-emerald-300">&quot;{location}&quot;</span>,
                </div>
                <div>{'};'}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
