import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const DEFAULT_ROLES = [
  'FULL-STACK DEVELOPER',
  'MERN STACK ENGINEER',
  'AI BUILDER',
];

export default function TypingSubtitle({ baseTitle, roles = DEFAULT_ROLES }) {
  const prefersReducedMotion = useReducedMotion();
  const items = baseTitle && !roles.includes(baseTitle.toUpperCase())
    ? [baseTitle.toUpperCase(), ...roles]
    : roles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(items[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const current = items[roleIndex % items.length];

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), 2100);
      return () => window.clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % items.length);
      }, 260);
      return () => window.clearTimeout(next);
    }

    const speed = deleting ? 36 : 62;
    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + (deleting ? -1 : 1));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, items, prefersReducedMotion, roleIndex]);

  const currentText = prefersReducedMotion
    ? baseTitle || items[0]
    : items[roleIndex % items.length].slice(0, charCount);

  return (
    <h2 className="inline-flex min-h-[1.75rem] items-center text-sm font-semibold tracking-[0.22em] text-violet-300 uppercase sm:text-base md:text-lg">
      <span>{currentText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-cyan-400"
        />
      )}
    </h2>
  );
}
