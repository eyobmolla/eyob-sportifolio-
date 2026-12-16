import { ArrowUp, Globe, Mail } from 'lucide-react';
import TechIcon from '../skills/TechIcon.jsx';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { SECTION_IDS, scrollToSection } from '../../utils/scrollToSection.js';

const QUICK_LINKS = [
  { id: SECTION_IDS.HERO, label: 'Home' },
  { id: SECTION_IDS.ABOUT, label: 'About' },
  { id: SECTION_IDS.SKILLS, label: 'Skills' },
  { id: SECTION_IDS.PROJECTS, label: 'Projects' },
  { id: SECTION_IDS.EXPERIENCE, label: 'Experience' },
  { id: SECTION_IDS.CONTACT, label: 'Contact' },
];

export default function Footer({ name = 'Eyob Molla', contact }) {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const socialLinks = contact?.socialLinks || [];

  return (
    <footer className="relative border-t border-white/10 bg-[#020205] px-5 py-12 sm:px-8 lg:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/35 bg-violet-500/10 font-mono text-xs font-semibold text-cyan-300">
                EM
              </span>
              <span className="font-display text-base font-semibold tracking-[0.1em] text-white uppercase">
                {name}
              </span>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Full-Stack Developer crafting responsive interfaces, resilient APIs, and practical
              web applications.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id, prefersReducedMotion)}
                className="font-mono text-xs tracking-wider text-zinc-400 uppercase transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-zinc-500">
            &copy; {currentYear} {name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => {
              const isEmail = social.id === 'email' || social.url?.startsWith('mailto:');
              const isExternal = /^https?:\/\//i.test(social.url || '');
              return (
                <a
                  key={social.id || social.label}
                  href={social.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
                >
                  {isEmail ? (
                    <Mail className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  ) : social.id === 'github' ? (
                    <TechIcon iconKey="github" className="h-3.5 w-3.5" />
                  ) : social.id === 'linkedin' || social.label?.toLowerCase() === 'linkedin' ? (
                    <TechIcon iconKey="linkedin" className="h-3.5 w-3.5 text-cyan-300" />
                  ) : (
                    <Globe className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  )}
                  <span>{social.label}</span>
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => scrollToSection(SECTION_IDS.HERO, prefersReducedMotion)}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200 transition-colors hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
