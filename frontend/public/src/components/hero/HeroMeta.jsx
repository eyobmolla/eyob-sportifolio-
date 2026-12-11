import { MapPin } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function HeroMeta({ location, availability }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-md sm:text-sm">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
        <span>
          <span className="text-zinc-400">Location:</span>{' '}
          <span className="font-medium text-zinc-100">{location}</span>
        </span>
      </div>

      <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/[0.06] px-3.5 py-1.5 text-xs text-zinc-200 backdrop-blur-md sm:text-sm">
        <span className="relative flex h-2 w-2 shrink-0">
          {!prefersReducedMotion && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-left leading-snug">{availability}</span>
      </div>
    </div>
  );
}
