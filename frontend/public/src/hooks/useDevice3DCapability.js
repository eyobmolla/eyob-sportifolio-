import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion.js';

export function useDevice3DCapability() {
  const prefersReducedMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setCanRender3D(false);
      return undefined;
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    };

    const update = () => {
      setCanRender3D(mediaQuery.matches && checkWebGL());
    };

    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  return canRender3D;
}
