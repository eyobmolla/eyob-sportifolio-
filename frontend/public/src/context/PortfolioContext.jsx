import { createContext, useContext, useEffect, useState } from 'react';
import { ABOUT_DATA } from '../data/aboutData.js';
import { CONTACT_DATA } from '../data/contactData.js';
import { HERO_DATA } from '../data/heroData.js';
import { PROJECTS_DATA } from '../data/projectsData.js';
import { EXPERIENCE_TIMELINE } from '../data/portfolioExtrasData.js';
import { SKILLS_DATA } from '../data/skillsData.js';
import { fetchPortfolioData } from '../services/api.js';

const DEFAULT_PORTFOLIO = {
  hero: HERO_DATA,
  about: ABOUT_DATA,
  skills: SKILLS_DATA,
  projects: PROJECTS_DATA,
  experiences: EXPERIENCE_TIMELINE,
  resume: null,
  contact: CONTACT_DATA,
};

const PortfolioContext = createContext({
  portfolio: DEFAULT_PORTFOLIO,
  loading: false,
  error: null,
});

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadPortfolio() {
      try {
        const data = await fetchPortfolioData();
        if (!isMounted || !data) return;

        setPortfolio({
          hero: data.hero ? { ...HERO_DATA, ...data.hero, actions: HERO_DATA.actions } : HERO_DATA,
          about: data.about
            ? {
                ...ABOUT_DATA,
                ...data.about,
                cards:
                  Array.isArray(data.about.cards) && data.about.cards.length > 0
                    ? data.about.cards
                    : ABOUT_DATA.cards,
              }
            : ABOUT_DATA,
          skills: {
            ...SKILLS_DATA,
            categories: Array.isArray(data.skillCategories) ? data.skillCategories : [],
          },
          projects: {
            ...PROJECTS_DATA,
            projects: Array.isArray(data.projects) ? data.projects : [],
          },
          experiences: Array.isArray(data.experiences) && data.experiences.length > 0
            ? data.experiences
            : EXPERIENCE_TIMELINE,
          resume: data.resume || null,
          contact: data.contact
            ? {
                ...CONTACT_DATA,
                ...data.contact,
                socialLinks:
                  Array.isArray(data.contact.socialLinks) && data.contact.socialLinks.length > 0
                    ? data.contact.socialLinks
                    : CONTACT_DATA.socialLinks,
              }
            : CONTACT_DATA,
        });
        setError(null);
      } catch (err) {
        if (!isMounted) return;
        // Keep local fallback data when backend is offline
        setError(err?.message || 'Using offline portfolio data');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPortfolio();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PortfolioContext.Provider value={{ portfolio, loading, error }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
