export const STATS_DATA = [
  { id: 'projects', label: 'Projects Built', value: 12, suffix: '+' },
  { id: 'tech', label: 'Technologies Used', value: 16, suffix: '+' },
  { id: 'commits', label: 'Git Commits', value: 420, suffix: '+' },
  { id: 'years', label: 'Years Learning', value: 4, suffix: '' },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'swe-degree',
    period: '2022 – Present (4th Year)',
    type: 'Education',
    title: 'B.Sc. in Software Engineering',
    organization: 'University Software Engineering Program, Ethiopia',
    summary:
      '4th-year Software Engineering student focusing on full-stack web architecture, algorithms, databases, and distributed systems.',
    highlights: ['Data Structures & Algorithms', 'Software Architecture & Testing', 'Database Management Systems'],
  },
  {
    id: 'mern-builder',
    period: '2024 – Present',
    type: 'Milestone',
    title: 'Full-Stack MERN & AI Product Builder',
    organization: 'Independent Projects & Open Source',
    summary:
      'Built end-to-end applications including Habesha Kitchen, EMT Marketplace, TutorBridge, and a full-stack CMS-backed portfolio.',
    highlights: ['React + Tailwind UI Systems', 'Express + MongoDB REST APIs', 'JWT Auth & Cloudinary Media'],
  },
  {
    id: 'hackathon',
    period: '2025',
    type: 'Hackathon',
    title: 'Campus Innovation Hackathon — Local Services Track',
    organization: 'Student Tech Collective',
    summary:
      'Designed and prototyped an AI-assisted local service matching workflow (EMT Marketplace) in 48 hours with a 4-person student team.',
    highlights: ['Rapid Prototyping', 'API Design', 'Team Lead & Frontend'],
  },
  {
    id: 'certifications',
    period: '2023 – 2025',
    type: 'Certification',
    title: 'Full-Stack Web Development & Modern JavaScript',
    organization: 'freeCodeCamp / Self-Directed Engineering',
    summary:
      'Completed project-based certifications covering Responsive Web Design, JavaScript Algorithms, and Backend APIs & Microservices.',
    highlights: ['Responsive UI', 'Node.js & Express', 'MongoDB Modeling'],
  },
];

export const SERVICES_DATA = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end MERN applications with clean architecture, responsive React UIs, authentication, and MongoDB data modeling.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: 'ai-apps',
    title: 'AI-Powered Experiences',
    description:
      'Practical AI-assisted search, matching flows, and interactive assistant interfaces tailored to real user problems.',
    tags: ['Smart Matching', 'UX Flows', 'Automation'],
  },
  {
    id: 'rest-apis',
    title: 'REST APIs & Auth',
    description:
      'Secure, rate-limited Express APIs with JWT authentication, input validation, role guards, and media upload pipelines.',
    tags: ['Express', 'JWT', 'Cloudinary'],
  },
  {
    id: 'ui-impl',
    title: 'Modern UI Implementation',
    description:
      'Accessible, animated interfaces with Tailwind CSS, Framer Motion, dark/light themes, and interactive 3D elements.',
    tags: ['Tailwind CSS', 'Motion', 'A11y'],
  },
];

export const AI_ASK_PRESETS = [
  {
    question: 'What is Eyob’s core tech stack?',
    keywords: ['stack', 'tech', 'mern', 'skills', 'react', 'node', 'mongo'],
    answer:
      'Eyob specializes in the MERN stack (MongoDB, Express.js, React, Node.js), plus Tailwind CSS, Vite, Git/GitHub, Docker, and Linux.',
  },
  {
    question: 'Is Eyob open to internships?',
    keywords: ['intern', 'hire', 'available', 'job', 'work', 'opportunity', 'open'],
    answer:
      'Yes! Eyob is a 4th-year Software Engineering student in Ethiopia actively open to software engineering internships and junior full-stack opportunities.',
  },
  {
    question: 'Tell me about his featured projects.',
    keywords: ['project', 'habesha', 'emt', 'tutor', 'built', 'portfolio'],
    answer:
      'His featured projects include Habesha Kitchen (food ordering with fasting filters), EMT Marketplace (AI-assisted service matching concept), TutorBridge (peer tutoring & escrow scheduling), and this CMS-powered portfolio.',
  },
  {
    question: 'How does he approach UI and code quality?',
    keywords: ['ui', 'ux', 'design', 'clean', 'quality', 'test', 'accessibility'],
    answer:
      'He focuses on modular components, accessible semantic HTML, responsive layouts, reduced-motion fallbacks, and clean separation between frontend UI and backend APIs.',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 't-1',
    quote:
      'Eyob consistently translates complex system requirements into clean, intuitive interfaces and reliable backend endpoints ahead of schedule.',
    author: 'Teammate — Campus Hackathon',
    role: 'Backend Collaborator (Placeholder)',
  },
  {
    id: 't-2',
    quote:
      'Strong problem-solving discipline in software engineering coursework, especially when debugging full-stack state and database schemas.',
    author: 'Academic Mentor',
    role: 'Software Engineering Dept. (Placeholder)',
  },
  {
    id: 't-3',
    quote:
      'Takes ownership of every detail—from responsive mobile ergonomics and light/dark accessibility to clean REST API contracts.',
    author: 'Peer Code Reviewer',
    role: 'Student Tech Collective (Placeholder)',
  },
];

export const BLOG_POSTS = [
  {
    id: 'mern-cms',
    date: 'Dec 2026',
    readTime: '4 min read',
    tag: 'MERN Architecture',
    title: 'Designing a Resilient Dual-App Portfolio with Offline Fallbacks',
    excerpt:
      'How merging live MongoDB CMS records with static local fallbacks keeps a portfolio fast and reliable even when APIs are asleep.',
    body: 'By hydrating PortfolioContext with local data immediately and merging live /api/portfolio payloads asynchronously, visitors experience zero layout shift while the admin CMS remains the source of truth.',
  },
  {
    id: 'ai-ux',
    date: 'Nov 2026',
    readTime: '3 min read',
    tag: 'AI Integration',
    title: 'Building Predictable AI Matching UX Without Fragile Prompts',
    excerpt:
      'Why structured intent extraction and deterministic UI cards beat raw chat walls in local service marketplaces.',
    body: 'Users hiring a plumber or tutor want ranked matches, transparent rates, and instant time slots—not five paragraphs of prose. Pairing lightweight intent classification with structured cards turns chat into action.',
  },
  {
    id: 'system-design',
    date: 'Oct 2026',
    readTime: '5 min read',
    tag: 'System Design',
    title: 'What 4th-Year Software Engineering Taught Me About State & Auth',
    excerpt:
      'Lessons from separating public read endpoints, admin JWT mutations, and sandboxed frontend demo state.',
    body: 'Keeping public portfolio reads decoupled from authenticated admin mutations simplifies caching, rate limiting, and security audits—while local demo sandboxes let recruiters test flows safely with zero database side effects.',
  },
];

export const CURRENTLY_ITEMS = [
  {
    label: 'Currently Building',
    title: 'TutorBridge Scheduling & Escrow Flow',
    detail: 'Refining conflict-free calendar slots and multi-role React dashboards.',
  },
  {
    label: 'Currently Learning',
    title: 'TypeScript, System Design & Three.js Performance',
    detail: 'Exploring instanced WebGL geometry, lazy chunks, and distributed caching.',
  },
  {
    label: 'Internship Readiness',
    title: 'Open for Software Engineering Internships',
    detail: 'Available for remote or hybrid full-stack MERN & frontend engineering roles.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What roles are you looking for?',
    a: 'Software Engineering Internships, Full-Stack (MERN) Intern/Junior roles, and Frontend Engineering opportunities.',
  },
  {
    q: 'Are your project live demos connected to a real database?',
    a: 'The interactive project demos run in a safe client-side sandbox using local mock data and localStorage so recruiters can test every flow without creating real accounts.',
  },
  {
    q: 'What is your primary stack?',
    a: 'React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Git/GitHub, and Docker.',
  },
];

export const RESUME_SUMMARY = {
  fullName: 'Eyob Molla',
  headline: '4th-Year Software Engineering Student • Full-Stack Developer (MERN)',
  location: 'Ethiopia',
  education: 'B.Sc. Software Engineering (4th Year, Expected 2027)',
  coreSkills: ['React.js', 'JavaScript (ES6+)', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Git & Docker', 'REST APIs'],
  highlights: [
    'Built a full-stack MERN Portfolio + JWT Admin CMS with Cloudinary uploads and dark/light theme architecture.',
    'Engineered interactive frontend sandboxes for Habesha Kitchen, EMT Marketplace, and TutorBridge.',
    'Strong academic foundation in Algorithms, Database Systems, and Software Engineering Design.',
  ],
};
