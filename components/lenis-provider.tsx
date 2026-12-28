'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

type LenisWindow = { lenis?: Lenis };
const lw = () => window as unknown as LenisWindow;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Respeta reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    // Lo exponemos para que otras partes (template, páginas) puedan
    // resetear su posición interna al cambiar de página.
    lw().lenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete lw().lenis;
    };
  }, []);

  // Al cambiar de página: arriba del todo, y Lenis se entera.
  // (Antes Lenis recordaba la posición de la página anterior y, al empezar a
  // hacer scroll, "saltaba" hacia abajo de golpe.)
  useEffect(() => {
    const l = lenisRef.current;
    if (l) {
      l.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
