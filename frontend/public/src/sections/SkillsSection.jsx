import { lazy, Suspense, useState } from 'react';
import { AlertCircle, Box, Cpu, LayoutGrid, Loader2 } from 'lucide-react';
import SkillCategoryGroup from '../components/skills/SkillCategoryGroup.jsx';
import CanvasErrorBoundary from '../components/three/CanvasErrorBoundary.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { useDevice3DCapability } from '../hooks/useDevice3DCapability.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

const SkillsOrbit3D = lazy(() => import('../components/three/SkillsOrbit3D.jsx'));

export default function SkillsSection() {
  const { portfolio, loading, error } = usePortfolio();
  const canRender3D = useDevice3DCapability();
  const [viewMode, setViewMode] = useState('orbit');
  const skillsData = portfolio.skills;
  const visibleCategories = (skillsData.categories || []).filter(
    (cat) => Array.isArray(cat.skills) && cat.skills.length > 0
  );
  return (
    <section
      id={SECTION_IDS.SKILLS}
      aria-label="Technical Skills section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Seamless transition divider from About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
      />

      {/* Connected ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -left-24 top-16 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -right-24 bottom-10 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <SectionHeader
            eyebrow={skillsData.eyebrow}
            title={skillsData.heading}
            subtitle={skillsData.subtitle}
          />

          {canRender3D && (
            <div
              role="group"
              aria-label="Skills view mode"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-cyan-500/20 text-cyan-200'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('orbit')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  viewMode === 'orbit'
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D Orbit</span>
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] py-12 font-mono text-sm text-zinc-400">
            <Loader2 className="h-5 w-5 animate-spin text-cyan-400" aria-hidden="true" />
            <span>Loading skills from database...</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex items-center justify-center gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-6 py-10 text-center text-sm text-rose-200"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
            <Cpu className="h-7 w-7 text-zinc-500" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-white">No skills added yet</h3>
            <p className="max-w-md text-xs text-zinc-400">
              Technologies added in the Admin CMS will appear here automatically.
            </p>
          </div>
        ) : canRender3D && viewMode === 'orbit' ? (
          <CanvasErrorBoundary
            fallback={
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {visibleCategories.map((category) => {
                  const isTools =
                    category.icon === 'tools' || /tools/i.test(category.title || category.id || '');
                  return (
                    <SkillCategoryGroup
                      key={category.id || category._id}
                      category={category}
                      className={isTools ? 'lg:col-span-3' : ''}
                    />
                  );
                })}
              </div>
            }
          >
            <Suspense
              fallback={
                <div className="flex h-[380px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] font-mono text-xs text-zinc-400">
                  Loading 3D Tech Orbit...
                </div>
              }
            >
              <SkillsOrbit3D categories={visibleCategories} />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {visibleCategories.map((category) => {
              const isTools =
                category.icon === 'tools' || /tools/i.test(category.title || category.id || '');
              return (
                <SkillCategoryGroup
                  key={category.id || category._id}
                  category={category}
                  className={isTools ? 'lg:col-span-3' : ''}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
