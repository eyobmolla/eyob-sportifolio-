export const SECTION_IDS = {
  HERO: 'hero',
  ABOUT: 'about',
  SKILLS: 'skills',
  PROJECTS: 'projects',
  EXPERIENCE: 'experience',
  CONTACT: 'contact',
};

/**
 * Smoothly scrolls to a section by ID while respecting reduced-motion preferences.
 * Safely updates the URL hash even if a future target section is not yet mounted.
 */
export function scrollToSection(sectionId, prefersReducedMotion = false) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { found: false, sectionId };
  }

  const target = document.getElementById(sectionId);
  const hash = `#${sectionId}`;

  if (window.location.hash !== hash) {
    window.history.replaceState(null, '', hash);
  }

  if (!target) {
    return { found: false, sectionId };
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  return { found: true, sectionId };
}
