export function isValidProjectUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

export const PROJECTS_DATA = {
  eyebrow: '03 // SELECTED WORK',
  heading: 'FEATURED PROJECTS',
  subtitle:
    "Some of the projects I've built while learning, experimenting, and developing practical solutions.",
  projects: [
    {
      id: 'emt-marketplace',
      name: 'EMT Marketplace',
      description:
        'An AI-powered service marketplace concept connecting customers with service providers.',
      technologies: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
      status: 'In Progress',
      // Replace with screenshot path or URL when available (e.g. '/images/emt-marketplace.png')
      image: null,
      // Replace null with verified repository / live URLs when published
      githubUrl: null,
      liveUrl: null,
      accent: 'violet',
      tag: 'AI // MARKETPLACE',
    },
    {
      id: 'teach-match-assist',
      name: 'Teach Match Assist',
      description:
        'A platform concept designed to help connect teachers with suitable opportunities.',
      technologies: ['React', 'JavaScript', 'Web Development'],
      status: 'In Progress',
      image: null,
      githubUrl: null,
      liveUrl: null,
      accent: 'cyan',
      tag: 'EDTECH // PLATFORM',
    },
    {
      id: 'personal-portfolio',
      name: 'Personal Portfolio',
      description:
        'A personal portfolio website showcasing my skills, projects, and development journey.',
      technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
      status: 'In Progress',
      image: null,
      githubUrl: null,
      liveUrl: null,
      accent: 'blue',
      tag: 'WORKSPACE // UI',
    },
  ],
};
