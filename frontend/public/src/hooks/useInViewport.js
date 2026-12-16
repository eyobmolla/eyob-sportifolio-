import { useEffect, useState } from 'react';

export function useInViewport(ref, rootMargin = '120px') {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref?.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
