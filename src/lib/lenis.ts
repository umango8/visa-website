import type Lenis from 'lenis';
import type { ScrollToOptions } from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTopImmediate(): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function scrollToTarget(
  target: number | string | HTMLElement,
  options?: ScrollToOptions
): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.1, ...options });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
    return;
  }

  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (el) {
    el.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
  }
}
