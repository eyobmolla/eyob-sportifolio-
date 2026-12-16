import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    setEnabled(true);
    let frameId = null;

    const handleMove = (event) => {
      const { clientX, clientY } = event;
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        setPos({ x: clientX, y: clientY });
        frameId = null;
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{
        background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.09), rgba(139, 92, 246, 0.05) 40%, transparent 72%)`,
      }}
    />
  );
}
