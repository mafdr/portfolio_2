'use client';

import { useEffect } from 'react';

/**
 * Se vuelve a montar en cada navegación dentro de /work/*.
 * Fuerza el scroll arriba al entrar a un proyecto.
 * Todo va en try/catch: si algo falla, simplemente no hace nada.
 */
export default function WorkTemplate({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const toTop = () => {
      try {
        window.scrollTo(0, 0);
      } catch {}
    };
    toTop();
    const raf = requestAnimationFrame(toTop);
    const t = window.setTimeout(toTop, 80);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, []);

  return <>{children}</>;
}
