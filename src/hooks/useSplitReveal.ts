import { type RefObject, useEffect, useRef } from 'react';
import { useAnimate } from 'framer-motion';
import SplitType from 'split-type';

export function useSplitReveal(targetRef: RefObject<HTMLElement | null>, enabled = true): void {
  const animateFnRef = useRef<(() => Promise<void>) | null>(null);
  const [, animate] = useAnimate();

  useEffect(() => {
    const el = targetRef.current;
    if (!el || !enabled) return;

    const split = new SplitType(el, { types: 'lines,words' });
    el.classList.add('splitted');

    animateFnRef.current = async () => {
      const words = split.words || [];
      if (words.length && !el.classList.contains('splitted-complete')) {
        words.forEach((word, i) => {
          animate(word, { y: '125%' }, { duration: 0 }).then(() =>
            animate(
              word,
              { y: 0 },
              {
                duration: 0.8,
                delay: 0.1,
                ease: 'circOut',
                onComplete: () => {
                  if (i === words.length - 1) {
                    el.classList.add('splitted-complete');
                    split.revert();
                  }
                },
              }
            )
          );
        });
      }
    };

    return () => {
      split.revert();
    };
  }, [targetRef, animate, enabled]);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          animateFnRef.current?.();
        }
      });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [targetRef]);
}
