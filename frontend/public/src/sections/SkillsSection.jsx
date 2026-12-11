import SkillCategoryGroup from '../components/skills/SkillCategoryGroup.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { SKILLS_DATA } from '../data/skillsData.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function SkillsSection() {
  return (
    <section
      id={SECTION_IDS.SKILLS}
      aria-label="Technical Skills section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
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
        <SectionHeader
          eyebrow={SKILLS_DATA.eyebrow}
          title={SKILLS_DATA.heading}
          subtitle={SKILLS_DATA.subtitle}
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {SKILLS_DATA.categories.map((category) => (
            <SkillCategoryGroup key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
