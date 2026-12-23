import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { setLenis } from '@/lib/lenis';
import { useScrollLock } from '@/state/atoms';

const SMOOTH_EASE = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export default function SmoothScroll(): null {
  const [scrollLock] = useScrollLock();
  const lenisRef = useRef<Lenis | null>(null);
  const scrollLockRef = useRef<boolean>(scrollLock);
  scrollLockRef.current = scrollLock;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      duration: 1.15,
      easing: SMOOTH_EASE,
      touchMultiplier: 1.5,
      autoResize: true,
    });

    lenisRef.current = lenis;
    setLenis(lenis);

    if (scrollLockRef.current) {
      lenis.stop();
    }

    const handlePageReady = () => {
      lenis.resize();
    };
    document.addEventListener('new-page-ready', handlePageReady);

    return () => {
      document.removeEventListener('new-page-ready', handlePageReady);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (scrollLock) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [scrollLock]);

  return null;
}
