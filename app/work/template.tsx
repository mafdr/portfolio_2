'use client';

import { useEffect } from 'react';

/**
 * Se vuelve a montar en cada navegación dentro de /work/*.
 * Fuerza el scroll arriba al entrar a un proyecto (y avisa a Lenis).
 * Todo va en try/catch: si algo falla, simplemente no hace nada.
 */
export default function WorkTemplate({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const toTop = () => {
      try {
        const l = (window as unknown as { lenis?: { scrollTo: (n: number, o?: object) => void } }).lenis;
        if (l) l.scrollTo(0, { immediate: true, force: true });
        else window.scrollTo(0, 0);
      } catch {}
    };
    toTop();
    const raf = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <>{children}</>;
}
