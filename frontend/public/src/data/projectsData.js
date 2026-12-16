export function isValidProjectUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

export const PROJECTS_DATA = {
  eyebrow: '03 // SELECTED WORK',
  heading: 'FEATURED PROJECTS',
  subtitle:
    'Real full-stack and frontend projects built and managed through the portfolio CMS.',
  projects: [],
};
