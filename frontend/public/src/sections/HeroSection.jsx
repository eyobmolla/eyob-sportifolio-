import { lazy, Suspense, useState } from 'react';
import { motion } from 'motion/react';
import AmbientBackground from '../components/ui/AmbientBackground.jsx';
import HeroContent from '../components/hero/HeroContent.jsx';
import ProfileVisual from '../components/hero/ProfileVisual.jsx';
import CanvasErrorBoundary from '../components/three/CanvasErrorBoundary.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { useDevice3DCapability } from '../hooks/useDevice3DCapability.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { SECTION_IDS, scrollToSection } from '../utils/scrollToSection.js';

const HeroScene3D = lazy(() => import('../components/three/HeroScene3D.jsx'));

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const canRender3D = useDevice3DCapability();
  const { portfolio } = usePortfolio();
  const heroData = portfolio.hero;
  const [navigationNotice, setNavigationNotice] = useState('');

  const handleViewProjects = () => {
    setNavigationNotice('');
    scrollToSection(heroData.actions.projects.targetId, prefersReducedMotion);
  };

  const handleContact = () => {
    setNavigationNotice('');
    scrollToSection(heroData.actions.contact.targetId, prefersReducedMotion);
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
            data={heroData}
            itemVariants={itemVariants}
            navigationNotice={navigationNotice}
            onDismissNotice={() => setNavigationNotice('')}
            onViewProjects={handleViewProjects}
            onContact={handleContact}
          />
        </div>

        <div className="lg:col-span-5">
          {canRender3D && !heroData.profileImage ? (
            <CanvasErrorBoundary
              fallback={
                <ProfileVisual
                  imageSrc={heroData.profileImage}
                  imageAlt={heroData.profileImageAlt}
                  name={heroData.name}
                  role={heroData.title}
                  location={heroData.location}
                />
              }
            >
              <Suspense
                fallback={
                  <ProfileVisual
                    imageSrc={heroData.profileImage}
                    imageAlt={heroData.profileImageAlt}
                    name={heroData.name}
                    role={heroData.title}
                    location={heroData.location}
                  />
                }
              >
                <HeroScene3D
                  name={heroData.name}
                  role={heroData.title}
                  location={heroData.location}
                />
              </Suspense>
            </CanvasErrorBoundary>
          ) : (
            <ProfileVisual
              imageSrc={heroData.profileImage}
              imageAlt={heroData.profileImageAlt}
              name={heroData.name}
              role={heroData.title}
              location={heroData.location}
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
