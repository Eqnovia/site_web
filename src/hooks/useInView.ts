import { useEffect, useState, type RefObject } from 'react';

/** Vrai quand l'élément est visible à l'écran. */
export function useInView(ref: RefObject<Element | null>, threshold = 0) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}
