import { motion } from 'motion/react';
import AboutCard from '../components/about/AboutCard.jsx';
import AboutNarrative from '../components/about/AboutNarrative.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { ABOUT_DATA } from '../data/aboutData.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { staggerChildren: 0.1, delayChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id={SECTION_IDS.ABOUT}
      aria-label="About Me section"
      className="relative scroll-mt-16 overflow-hidden bg-[#030307] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Seamless transition divider from Hero section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
      />

      {/* Subtle connected ambient lighting & grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-orb-slow absolute -right-24 top-12 h-[22rem] w-[22rem] rounded-full bg-violet-600/12 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
        <div className="animate-orb-slow-reverse absolute -left-24 bottom-8 h-[20rem] w-[20rem] rounded-full bg-blue-600/12 blur-[120px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="bg-workspace-grid mask-radial-fade absolute inset-0 opacity-45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionHeader
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.heading}
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <AboutNarrative
              introduction={ABOUT_DATA.introduction}
              additionalParagraph={ABOUT_DATA.additionalParagraph}
              careerGoalLabel={ABOUT_DATA.careerGoalLabel}
              careerGoal={ABOUT_DATA.careerGoal}
            />
          </div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7"
          >
            {ABOUT_DATA.cards.map((card) => (
              <AboutCard key={card.id} card={card} variants={cardVariants} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
