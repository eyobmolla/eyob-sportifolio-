import { useState } from 'react';
import { motion } from 'motion/react';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import TerminalWidget from '../components/terminal/TerminalWidget.jsx';
import CursorGlow from '../components/ui/CursorGlow.jsx';
import ScrollProgressBar from '../components/ui/ScrollProgressBar.jsx';
import { PortfolioProvider, usePortfolio } from '../context/PortfolioContext.jsx';
import AboutSection from '../sections/AboutSection.jsx';
import ContactSection from '../sections/ContactSection.jsx';
import ExperienceSection from '../sections/ExperienceSection.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import ProjectsSection from '../sections/ProjectsSection.jsx';
import SkillsSection from '../sections/SkillsSection.jsx';

function PortfolioHomeContent() {
  const { portfolio } = usePortfolio();
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-[100dvh] w-full overflow-x-hidden bg-[#030307] text-zinc-100"
    >
      <ScrollProgressBar />
      <CursorGlow />
      <Navbar
        brandName={portfolio.hero?.name || 'EYOB MOLLA'}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="pt-16 focus:outline-none">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection contact={portfolio.contact} />
      </main>

      <Footer name={portfolio.hero?.name || 'Eyob Molla'} contact={portfolio.contact} />

      <TerminalWidget
        isOpen={terminalOpen}
        onToggle={() => setTerminalOpen((prev) => !prev)}
        onClose={() => setTerminalOpen(false)}
        hero={portfolio.hero}
        about={portfolio.about}
        skills={portfolio.skills}
        projects={portfolio.projects}
        contact={portfolio.contact}
      />
    </motion.div>
  );
}

export default function PortfolioHome() {
  return (
    <PortfolioProvider>
      <PortfolioHomeContent />
    </PortfolioProvider>
  );
}
