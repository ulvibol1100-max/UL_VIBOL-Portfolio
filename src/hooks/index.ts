import { useEffect, useRef, useState } from 'react';

export function useMedia(query: string) {
  const [match, set] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => set(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** true while the element is near the viewport */
export function useNear<T extends HTMLElement>(margin = '200px') {
  const ref = useRef<T>(null);
  const [near, set] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), {
      rootMargin: margin,
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, near] as const;
}
