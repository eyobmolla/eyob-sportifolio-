import { useState } from 'react';
import { motion } from 'motion/react';
import AmbientBackground from '../components/ui/AmbientBackground.jsx';
import HeroContent from '../components/hero/HeroContent.jsx';
import ProfileVisual from '../components/hero/ProfileVisual.jsx';
import { HERO_DATA } from '../data/heroData.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { SECTION_IDS, scrollToSection } from '../utils/scrollToSection.js';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [navigationNotice, setNavigationNotice] = useState('');

  const handleSectionNavigate = (sectionId, sectionName) => {
    const result = scrollToSection(sectionId, prefersReducedMotion);
    setNavigationNotice(
      result.found
        ? `Scrolled to #${sectionId} — ${sectionName} section will be implemented in a later phase.`
        : `Target #${sectionId} ready — ${sectionName} section will be implemented in a later phase.`
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { staggerChildren: 0.09, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id={SECTION_IDS.HERO}
      aria-label="Hero section"
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <AmbientBackground showCorners={false} showParticles />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-7">
          <HeroContent
            data={HERO_DATA}
            itemVariants={itemVariants}
            navigationNotice={navigationNotice}
            onDismissNotice={() => setNavigationNotice('')}
            onViewProjects={() =>
              handleSectionNavigate(HERO_DATA.actions.projects.targetId, 'Projects')
            }
            onContact={() =>
              handleSectionNavigate(HERO_DATA.actions.contact.targetId, 'Contact')
            }
          />
        </div>

        <div className="lg:col-span-5">
          <ProfileVisual
            imageSrc={HERO_DATA.profileImage}
            imageAlt={HERO_DATA.profileImageAlt}
            name="Eyob Molla"
            role="Full-Stack Developer"
            location={HERO_DATA.location}
          />
        </div>
      </motion.div>
    </section>
  );
}
