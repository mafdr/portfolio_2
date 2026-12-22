'use client';

import { useLayoutEffect } from 'react';

/**
 * template.tsx se vuelve a montar en CADA navegación dentro de /work/*,
 * a diferencia de layout.tsx. Lo usamos para forzar scroll arriba al entrar
 * a un proyecto (Lenis / el scroll de la home se quedaban a mitad de página).
 */
export default function WorkTemplate({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    const prev = history.scrollRestoration;
    history.scrollRestoration = 'manual';

    const toTop = () => {
      // Si Lenis expone su instancia, la usamos; si no, scroll nativo.
      const lenis = (window as unknown as { lenis?: { scrollTo: (n: number, o?: object) => void } }).lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    toTop();
    // Repetimos por si Lenis o el layout se reajustan tras el montaje.
    const raf = requestAnimationFrame(toTop);
    const t = window.setTimeout(toTop, 60);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      history.scrollRestoration = prev;
    };
  }, []);

  return <>{children}</>;
}
