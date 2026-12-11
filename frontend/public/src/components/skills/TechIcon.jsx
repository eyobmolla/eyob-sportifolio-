import { Code2 } from 'lucide-react';

const ICON_RENDERERS = {
  html5: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 3.5h15l-1.35 14.85L12 20.5l-6.15-2.15L4.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 7.5H8.3l.35 3.8h6.8l-.45 4.3-3 .9-3-.9-.2-2.1"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  css3: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 3.5h15l-1.35 14.85L12 20.5l-6.15-2.15L4.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8 7.5h8l-.35 3.8H9.2l-.2 2.2 3 .9 3-.9.2-1.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  javascript: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M10.5 10.5v5.1c0 1.25-.65 1.9-1.75 1.9-.7 0-1.25-.25-1.65-.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16.8 11.4c-.35-.55-.9-.85-1.6-.85-.95 0-1.6.5-1.6 1.3 0 .85.65 1.2 1.75 1.55 1.15.35 1.75.8 1.75 1.8 0 1.05-.85 1.75-2.05 1.75-.95 0-1.75-.35-2.25-1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  ),
  react: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="1.75" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(60 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ),
  tailwind: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.12-2.15-4.59-2.15Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  nodejs: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.75 19.75 7.2v9.6L12 21.25 4.25 16.8V7.2L12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 15.2V8.8l5.6 6.4V8.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  express: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3"
        y="4.5"
        width="18"
        height="15"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7 9.5h3.5M7 12h2.8M7 14.5h3.5M13.2 9.5l3.8 5M17 9.5l-3.8 5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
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
  mongodb: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3c2.8 3.2 4.5 6.4 4.5 9.6 0 3.3-1.8 5.9-4.5 7.4-2.7-1.5-4.5-4.1-4.5-7.4C7.5 9.4 9.2 6.2 12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 8.5V21"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  ),
  mysql: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5 6.2v5.4c0 1.5 3.13 2.7 7 2.7s7-1.2 7-2.7V6.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M5 11.6V17c0 1.5 3.13 2.7 7 2.7s7-1.2 7-2.7v-5.4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  ),
  git: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="7" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="7" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17" cy="10" r="2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7 8.5v7M9 17.2c3.8-.3 8-1.9 8-5.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  ),
  github: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 19c-4 1.2-4-2-5.5-2.5m11 4.5v-3.1c0-.9.3-1.5.7-1.9 2.4-.3 4.8-1.2 4.8-5.3a4.1 4.1 0 0 0-1.1-2.9 3.8 3.8 0 0 0-.1-2.8s-.9-.3-2.9 1.1a10 10 0 0 0-5.4 0C8.5 4.7 7.6 5 7.6 5a3.8 3.8 0 0 0-.1 2.8A4.1 4.1 0 0 0 6.4 10.7c0 4.1 2.4 5 4.8 5.3.4.4.7 1 .7 1.9V21"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  docker: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6.5 10.5h3v2.5h-3v-2.5Zm3.5 0h3v2.5h-3v-2.5Zm3.5 0h3v2.5h-3v-2.5Zm-3.5-3h3v2.5h-3V7.5Zm3.5 0h3v2.5h-3V7.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M3.2 13.5h14.4c1.2 0 2.2-.5 2.9-1.4.4.8.4 1.8-.1 2.8-1.2 2.4-3.7 3.8-7.4 3.8-5.2 0-8.9-2.1-9.8-5.2Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </svg>
  ),
  linux: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="m7.5 10 3 2.2-3 2.3M12 14.5h4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vscode: (className) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="m16.5 3.5 4 1.8v13.4l-4 1.8-8.2-7.5L4.5 16l-1.5-1.2L6.8 12 3 9.2 4.5 8l3.8 3 8.2-7.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path d="M16.5 6.8v10.4L11.5 12l5-5.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
};

export default function TechIcon({ iconKey, className = 'h-5 w-5' }) {
  const renderer = ICON_RENDERERS[iconKey];
  if (!renderer) {
    return <Code2 aria-hidden="true" className={className} />;
  }
  return renderer(className);
}
