import { SECTION_IDS } from '../utils/scrollToSection.js';

export const HERO_DATA = {
  greeting: "HELLO, I'M",
  name: 'EYOB MOLLA',
  title: 'FULL-STACK DEVELOPER',
  description:
    'I design and build modern, responsive, and user-friendly digital experiences. I enjoy turning ideas into practical solutions through clean code and creative technology.',
  location: 'Ethiopia',
  availability: 'Open to internship and development opportunities.',
  actions: {
    projects: {
      label: 'VIEW MY PROJECTS',
      targetId: SECTION_IDS.PROJECTS,
    },
    contact: {
      label: 'CONTACT ME',
      targetId: SECTION_IDS.CONTACT,
    },
  },
  // Replace `profileImage` with an imported asset (e.g. `import profileImg from '../assets/profile.jpg'`)
  // or a hosted image URL when your personal photo is ready.
  profileImage: null,
  profileImageAlt: 'Eyob Molla — Full-Stack Developer',
};
