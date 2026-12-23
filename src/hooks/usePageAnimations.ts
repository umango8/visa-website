import { useRouter } from 'next/router';
import { animate as motionAnimate, useAnimate } from 'framer-motion';
import SplitType from 'split-type';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';
import { usePageTransition } from '@/state/atoms';

export function useHeaderEnterAnimation(baseDelay = 0.5): void {
  useIsomorphicLayoutEffect(() => {
    const items = document.querySelectorAll('.js-header-item');
    items.forEach((el, i) => {
      motionAnimate(
        el,
        { y: [50, 0] },
        { duration: 0.6, ease: 'easeInOut', delay: baseDelay + 0.08 * i }
      );
    });
  }, []);
}

export function usePageEnterReset(): void {
  const [, animate] = useAnimate();
  const [, setTransition] = usePageTransition();
  const router = useRouter();

  useIsomorphicLayoutEffect(() => {
    const bg = document.querySelector('.js-page-animate-bg');
    const content = document.querySelectorAll('.js-page-content');
    if (bg) {
      if (content.length) {
        animate(content, { y: 0, opacity: 1 }, { duration: 0 });
      }
      animate(bg, { scaleY: 0 }, { duration: 0.6, ease: 'easeInOut' });
    }
    setTransition({ mode: 'wait', name: 'default' });
  }, [router.pathname]);
}

export function HomePageAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.5);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    const links = document.querySelectorAll('.js-intro-link');
    const logo = document.querySelector('.js-main-logo');
    const text = document.querySelector('.js-main-text');

    if (logo) {
      animate(logo, { y: ['150%', '0%'] }, { duration: 1.2, ease: 'circInOut', delay: 0.5 });
    }
    if (text) {
      animate(text, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.5 });
    }
    links.forEach((el, i) => {
      animate(el, { y: ['101%', '0%'] }, { duration: 0.6, ease: 'easeInOut', delay: 0.5 + 0.08 * i });
    });
  }, []);

  return null;
}

export function AboutPageAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.3);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    const title = document.querySelector('.js-about-title');
    const back = document.querySelector('.js-about-back');
    const contents = document.querySelectorAll('.js-about-content');
    const image = document.querySelector('.js-about-image');

    if (title) animate(title, { y: ['105%', '0%'] }, { duration: 0.6, ease: 'easeInOut', delay: 0.4 });
    if (back) animate(back, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.4 });
    if (image) animate(image, { opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.6 });
    contents.forEach((el, i) => {
      animate(el, { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut', delay: 0.3 + 0.1 * i });
    });
  }, []);

  return null;
}

export function ServicesListAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.2);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    let split: SplitType | undefined;
    const title = document.querySelector<HTMLElement>('.js-services-title');
    const text = document.querySelector('.js-services-text');
    const count = document.querySelector('.js-services-count');
    const back = document.querySelector('.js-services-back');
    const contents = document.querySelectorAll('.js-services-content');

    if (title) {
      split = new SplitType(title, { types: 'lines,words' });
      if (split.words?.length) {
        title.classList.add('splitted');
        split.words.forEach((word) => {
          animate(word, { y: '105%' }, { duration: 0 }).then(() =>
            animate(word, { y: 0 }, { duration: 0.6, ease: 'easeInOut', delay: 0.3 })
          );
        });
      }
    }
    if (count) animate(count, { y: ['105%', '0%'] }, { duration: 0.6, ease: 'easeInOut', delay: 0.3 });
    if (back) animate(back, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.3 });
    if (text) animate(text, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.4 });
    contents.forEach((el) => {
      animate(el, { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut', delay: 0.4 });
    });

    return () => {
      split?.revert();
    };
  }, []);

  return null;
}

export function ServiceDetailAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.5);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    let split: SplitType | undefined;
    const title = document.querySelector<HTMLElement>('.js-service-title');
    const text = document.querySelector('.js-service-text');
    const back = document.querySelector('.js-service-back');
    const contents = document.querySelectorAll('.js-service-content');
    const images = document.querySelectorAll('.js-service-image');

    if (title) {
      split = new SplitType(title, { types: 'lines,words' });
      if (split.words?.length) {
        title.classList.add('splitted');
        split.words.forEach((word) => {
          animate(word, { y: '115%' }, { duration: 0 }).then(() =>
            animate(word, { y: 0 }, { duration: 0.7, ease: 'easeInOut', delay: 0.6 })
          );
        });
      }
    }
    if (images.length) animate(images, { scale: [0.2, 1], opacity: [0, 1] }, { duration: 0.8, ease: 'easeInOut', delay: 1 });
    if (back) animate(back, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.6 });
    if (text) animate(text, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.7 });
    contents.forEach((el) => {
      animate(el, { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut', delay: 0.7 });
    });

    return () => {
      split?.revert();
    };
  }, []);

  return null;
}

export function ContactsPageAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.3);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    const title = document.querySelector('.js-contacts-title');
    const back = document.querySelector('.js-contacts-back');
    const contents = document.querySelectorAll('.js-contacts-content');

    if (title) animate(title, { y: ['105%', '0%'] }, { duration: 0.6, ease: 'easeInOut', delay: 0.4 });
    if (back) animate(back, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.4 });
    contents.forEach((el, i) => {
      animate(el, { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut', delay: 0.3 + 0.1 * i });
    });
  }, []);

  return null;
}

export function PolicyPageAnimation(): null {
  const [, animate] = useAnimate();
  useHeaderEnterAnimation(0.3);
  usePageEnterReset();

  useIsomorphicLayoutEffect(() => {
    const title = document.querySelector('.js-privacy-title');
    const back = document.querySelector('.js-privacy-back');
    const body = document.querySelectorAll('.js-privacy-body');

    if (title) animate(title, { y: ['105%', '0%'] }, { duration: 0.6, ease: 'easeInOut', delay: 0.4 });
    if (back) animate(back, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.4 });
    body.forEach((el, i) => {
      animate(el, { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut', delay: 0.3 + 0.1 * i });
    });
  }, []);

  return null;
}

export function ErrorPageAnimation(): null {
  useHeaderEnterAnimation(0.5);

  useIsomorphicLayoutEffect(() => {
    const content = document.querySelector('.js-error-page-content');
    if (content) {
      motionAnimate(content, { y: [30, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeInOut', delay: 0.6 });
    }
  }, []);

  return null;
}
