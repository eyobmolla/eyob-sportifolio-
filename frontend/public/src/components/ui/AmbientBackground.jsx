import ParticleField from './ParticleField.jsx';

export default function AmbientBackground({
  showCorners = true,
  showParticles = true,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#030307] ${className}`}
    >
      {/* Ambient gradient lighting orbs */}
      <div className="animate-orb-slow absolute -top-32 left-1/4 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px] sm:h-[34rem] sm:w-[34rem]" />
      <div className="animate-orb-slow-reverse absolute -bottom-36 right-1/4 h-[24rem] w-[24rem] translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px] sm:h-[32rem] sm:w-[32rem]" />
      <div className="absolute left-1/2 top-1/2 h-[18rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[110px]" />

      {/* Architectural grid with soft edge vignette */}
      <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-75" />

      {/* Subtle particle network */}
      {showParticles && <ParticleField />}

      {/* Minimal developer-workspace corner HUD brackets */}
      {showCorners && (
        <div className="absolute inset-4 sm:inset-8">
          <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-violet-400/30" />
          <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-blue-400/30" />
          <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-blue-400/30" />
          <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-violet-400/30" />
        </div>
      )}

      {/* Depth vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(3,3,7,0.85)_100%)]" />
    </div>
  );
}
