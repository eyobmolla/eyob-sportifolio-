import bcrypt from 'bcryptjs';
import env from '../config/env.js';
import Admin from '../models/Admin.js';
import PortfolioContent from '../models/PortfolioContent.js';
import Project from '../models/Project.js';
import SkillCategory from '../models/SkillCategory.js';

const DEFAULT_CONTENT = {
  key: 'main',
  hero: {
    greeting: "HELLO, I'M",
    name: 'EYOB MOLLA',
    title: 'FULL-STACK DEVELOPER',
    description:
      'I design and build modern, responsive, and user-friendly digital experiences. I enjoy turning ideas into practical solutions through clean code and creative technology.',
    location: 'Ethiopia',
    availability: 'Open to internship and development opportunities.',
    profileImage: null,
    profileImageAlt: 'Eyob Molla — Full-Stack Developer',
  },
  about: {
    eyebrow: '01 // PROFILE OVERVIEW',
    heading: 'ABOUT ME',
    introduction:
      "I'm Eyob Molla, a Full-Stack Developer passionate about building modern web applications and solving real-world problems through technology.",
    additionalParagraph:
      "I enjoy working with frontend and backend technologies, creating responsive user interfaces, developing APIs, and working with databases. I'm continuously learning and improving my skills by building practical projects.",
    careerGoalLabel: 'Career Goal',
    careerGoal:
      'My goal is to grow as a software developer, contribute to meaningful projects, and gain professional experience through internship and development opportunities.',
    cards: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Building responsive and interactive user interfaces.',
        icon: 'frontend',
        accent: 'cyan',
      },
      {
        id: 'backend',
        title: 'Backend Development',
        description: 'Developing server-side applications and APIs.',
        icon: 'backend',
        accent: 'violet',
      },
      {
        id: 'database',
        title: 'Database Management',
        description: 'Working with databases and managing application data.',
        icon: 'database',
        accent: 'indigo',
      },
      {
        id: 'learning',
        title: 'Continuous Learning',
        description: 'Exploring new technologies and improving development skills.',
        icon: 'learning',
        accent: 'blue',
      },
    ],
  },
  contact: {
    eyebrow: '05 // GET IN TOUCH',
    heading: 'CONTACT ME',
    subtitle:
      'Have a project idea, internship opportunity, or collaboration in mind? Send a message and I will get back to you.',
    email: 'eyob.molla@example.com',
    location: 'Ethiopia',
    availability: 'Open to internship & full-stack development opportunities.',
    responseTime: 'Usually responds within 24–48 hours',
    socialLinks: [
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/eyob-molla',
        handle: 'github.com/eyob-molla',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/eyob-molla',
        handle: 'linkedin.com/in/eyob-molla',
      },
    ],
  },
};

const DEFAULT_SKILL_CATEGORIES = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    icon: 'frontend',
    accent: 'cyan',
    order: 1,
    skills: [
      { id: 'html5', name: 'HTML5', iconKey: 'html5' },
      { id: 'css3', name: 'CSS3', iconKey: 'css3' },
      { id: 'javascript', name: 'JavaScript', iconKey: 'javascript' },
      { id: 'react', name: 'React.js', iconKey: 'react' },
      { id: 'tailwind', name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    icon: 'backend',
    accent: 'violet',
    order: 2,
    skills: [
      { id: 'nodejs', name: 'Node.js', iconKey: 'nodejs' },
      { id: 'express', name: 'Express.js', iconKey: 'express' },
      { id: 'rest-apis', name: 'REST APIs', iconKey: 'rest' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    accent: 'indigo',
    order: 3,
    skills: [
      { id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb' },
      { id: 'mysql', name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'tools-technologies',
    title: 'Tools & Technologies',
    icon: 'tools',
    accent: 'blue',
    order: 4,
    skills: [
      { id: 'git', name: 'Git', iconKey: 'git' },
      { id: 'github', name: 'GitHub', iconKey: 'github' },
      { id: 'docker', name: 'Docker', iconKey: 'docker' },
      { id: 'linux', name: 'Linux', iconKey: 'linux' },
      { id: 'vscode', name: 'VS Code', iconKey: 'vscode' },
    ],
  },
];

const DEMO_PROJECT_IDS = [
  'emt-marketplace',
  'teach-match-assist',
  'personal-portfolio',
  'habesha-kitchen',
  'tutor-bridge',
];

export async function cleanupDemoProjects() {
  const result = await Project.deleteMany({ id: { $in: DEMO_PROJECT_IDS } });
  if (result.deletedCount > 0) {
    console.log(`Removed ${result.deletedCount} demo project(s) from MongoDB.`);
  }
}

export async function seedDefaultPortfolio() {
  await cleanupDemoProjects();

  const existingContent = await PortfolioContent.findOne({ key: 'main' });
  if (!existingContent) {
    await PortfolioContent.create(DEFAULT_CONTENT);
  } else if (existingContent.contact?.socialLinks) {
    const filteredLinks = existingContent.contact.socialLinks
      .filter(
        (link) =>
          link.id !== 'email' &&
          link.label?.toLowerCase() !== 'email' &&
          !link.url?.toLowerCase().startsWith('mailto:')
      )
      .map((link) => {
        if (link.id === 'github' && link.url === 'https://github.com/') {
          return { ...link.toObject(), url: 'https://github.com/eyob-molla' };
        }
        if (link.id === 'linkedin' && link.url === 'https://linkedin.com/') {
          return { ...link.toObject(), url: 'https://linkedin.com/in/eyob-molla' };
        }
        return link;
      });

    if (filteredLinks.length !== existingContent.contact.socialLinks.length) {
      existingContent.contact.socialLinks = filteredLinks;
      await existingContent.save();
    }
  }

  const skillCount = await SkillCategory.countDocuments();
  if (skillCount === 0) {
    await SkillCategory.insertMany(DEFAULT_SKILL_CATEGORIES);
  }

  const adminCount = await Admin.countDocuments();
  if (adminCount === 0 && env.adminEmail && env.adminPassword) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await Admin.create({
      name: env.adminName,
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: 'admin',
    });
    console.log(`Initial admin account seeded for ${env.adminEmail}`);
  }
}
