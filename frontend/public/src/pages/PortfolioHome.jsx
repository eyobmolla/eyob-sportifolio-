import { motion } from 'motion/react';
import AboutSection from '../sections/AboutSection.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import SkillsSection from '../sections/SkillsSection.jsx';
import { SECTION_IDS } from '../utils/scrollToSection.js';

export default function PortfolioHome() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-[100dvh] w-full overflow-x-hidden bg-[#030307] text-zinc-100"
    >
      <HeroSection />
      <AboutSection />
      <SkillsSection />

      {/* Future phases will mount Projects, Contact, Terminal, and Footer sections here */}
      <div id={SECTION_IDS.PROJECTS} aria-hidden="true" className="scroll-mt-16" />
      <div id={SECTION_IDS.CONTACT} aria-hidden="true" className="scroll-mt-16" />
    </motion.main>
  );
}
