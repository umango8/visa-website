import { cloneElement, type ReactElement, useEffect, useRef } from 'react';

let sharedObserver: IntersectionObserver | null = null;

export interface RevealProps {
  children: ReactElement<Record<string, any>>;
  type?: string;
  delay?: number;
  maskAnimation?: boolean;
  [key: string]: any;
}

export default function Reveal({ children, type, delay = 0, maskAnimation, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sharedObserver && typeof IntersectionObserver !== 'undefined') {
      sharedObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              obs.unobserve(el);
              setTimeout(() => {
                el.classList.add('is-revealed');
                if (el.dataset.maskReveal) {
                  setTimeout(() => {
                    el.classList.add('is-revealed-mask');
                  }, 600);
                }
              }, 1000 * delay);
            }
          });
        },
        { rootMargin: '0px -80px 0px 0px' }
      );
    }
  }, [delay, maskAnimation]);

  useEffect(() => {
    const el = ref.current;
    if (el && sharedObserver) sharedObserver.observe(el);
    return () => {
      if (el && sharedObserver) sharedObserver.unobserve(el);
    };
  }, []);

  return cloneElement(children, {
    ...rest,
    ...children.props,
    ref,
    'data-reveal': true,
    'data-reveal-type': type,
    'data-mask-reveal': maskAnimation,
  });
}
