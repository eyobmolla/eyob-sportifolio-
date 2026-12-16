import { Code2 } from 'lucide-react';
import {
  SiAngular,
  SiBootstrap,
  SiCss,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from 'react-icons/si';

const SIMPLE_ICON_MAP = {
  html5: { Icon: SiHtml5, color: '#E34F26' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  css3: { Icon: SiCss, color: '#1572B6' },
  css: { Icon: SiCss, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  js: { Icon: SiJavascript, color: '#F7DF1E' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  ts: { Icon: SiTypescript, color: '#3178C6' },
  react: { Icon: SiReact, color: '#61DAFB' },
  reactjs: { Icon: SiReact, color: '#61DAFB' },
  nextjs: { Icon: SiNextdotjs, color: '#E2E8F0' },
  next: { Icon: SiNextdotjs, color: '#E2E8F0' },
  vue: { Icon: SiVuedotjs, color: '#4FC08D' },
  vuejs: { Icon: SiVuedotjs, color: '#4FC08D' },
  angular: { Icon: SiAngular, color: '#DD0031' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4' },
  tailwindcss: { Icon: SiTailwindcss, color: '#06B6D4' },
  sass: { Icon: SiSass, color: '#CC6699' },
  bootstrap: { Icon: SiBootstrap, color: '#7952B3' },
  redux: { Icon: SiRedux, color: '#764ABC' },
  vite: { Icon: SiVite, color: '#646CFF' },
  nodejs: { Icon: SiNodedotjs, color: '#339933' },
  node: { Icon: SiNodedotjs, color: '#339933' },
  express: { Icon: SiExpress, color: '#A78BFA' },
  expressjs: { Icon: SiExpress, color: '#A78BFA' },
  python: { Icon: SiPython, color: '#3776AB' },
  django: { Icon: SiDjango, color: '#44B78B' },
  flask: { Icon: SiFlask, color: '#E2E8F0' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  postgresql: { Icon: SiPostgresql, color: '#4169E1' },
  postgres: { Icon: SiPostgresql, color: '#4169E1' },
  prisma: { Icon: SiPrisma, color: '#38BDF8' },
  redis: { Icon: SiRedis, color: '#DC382D' },
  graphql: { Icon: SiGraphql, color: '#E10098' },
  firebase: { Icon: SiFirebase, color: '#FFCA28' },
  git: { Icon: SiGit, color: '#F05032' },
  github: { Icon: SiGithub, color: '#E2E8F0' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  linux: { Icon: SiLinux, color: '#FCC624' },
  figma: { Icon: SiFigma, color: '#F24E1E' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
};

const CUSTOM_ICON_RENDERERS = {
  rest: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 8c-1.5 0-2 .8-2 2v1c0 .7-.5 1-1 1 .5 0 1 .3 1 1v1c0 1.2.5 2 2 2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 8c1.5 0 2 .8 2 2v1c0 .7.5 1 1 1-.5 0-1 .3-1 1v1c0 1.2-.5 2-2 2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.5h5M13 8.8l1.7 1.7L13 12.2M14.5 14h-5M11 12.3 9.3 14 11 15.7"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vscode: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} style={{ color: '#007ACC' }}>
      <path
        d="m16.5 3.5 4 1.8v13.4l-4 1.8-8.2-7.5L4.5 16l-1.5-1.2L6.8 12 3 9.2 4.5 8l3.8 3 8.2-7.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path d="M16.5 6.8v10.4L11.5 12l5-5.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  linkedin: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} style={{ color: '#0A66C2' }}>
      <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M8 10.5v6M8 7.5v.01M12 16.5v-6m0 2c0-1.35 1-2.25 2.3-2.25 1.35 0 2.2.9 2.2 2.45v3.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function TechIcon({ iconKey, iconUrl, name, className = 'h-5 w-5' }) {
  if (iconUrl) {
    return (
      <img
        src={iconUrl}
        alt={name || iconKey || 'Technology icon'}
        loading="lazy"
        className={`${className} object-contain`}
      />
    );
  }

  const normalizedKey = String(iconKey || name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const simpleEntry = SIMPLE_ICON_MAP[normalizedKey];
  if (simpleEntry) {
    const { Icon, color } = simpleEntry;
    return <Icon aria-hidden="true" className={className} style={{ color }} />;
  }

  const customRenderer = CUSTOM_ICON_RENDERERS[normalizedKey];
  if (customRenderer) {
    return customRenderer(className);
  }

  return <Code2 aria-hidden="true" className={className} />;
}
