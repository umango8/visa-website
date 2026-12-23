import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { useAnimate } from 'framer-motion';
import { useSetRecoilState } from 'recoil';
import { useRefsArray } from '@/hooks/useRefsArray';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { padZero } from '@/lib/format';
import { viewport } from '@/lib/viewport';
import { preloaderReadyState, useIntroImageIndex } from '@/state/atoms';

const SLIDES = [0, 1, 2, 3, 4];
const usedSlides: number[] = [];

function pickNextSlide(pool: number[], used: number[]): number {
  const available = pool.filter((idx) => !used.includes(idx));
  if (available.length === 0) {
    used.length = 0;
    return Math.floor(Math.random() * pool.length);
  }
  return available[Math.floor(Math.random() * available.length)];
}

function getDigit(num: number, pos: number): string {
  return padZero(num)?.split('')[pos] ?? '0';
}

let shouldCycle = true;
let isFirstRun = true;
let cycleTimer: ReturnType<typeof setInterval> | undefined;

export default function Preloader() {
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const setPreloaderReady = useSetRecoilState(preloaderReadyState);
  const [, animate] = useAnimate();

  const imgRefs = useRefsArray<HTMLImageElement>(Array.from({ length: 5 }));
  const slideRefs = useRefsArray<HTMLDivElement>(Array.from({ length: 5 }));
  const [activeSlide, setActiveSlide] = useState(1);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const clipPathRef = useRef<SVGClipPathElement | null>(null);
  const [, setIntroIndex] = useIntroImageIndex();

  const [targetPercent, setTargetPercent] = useState({ prev: 0, next: 0 });
  const [displayPercent, setDisplayPercent] = useState({ prev: 0, next: 0 });
  const [flipState, setFlipState] = useState(0);

  const prevD1 = useRef<HTMLSpanElement | null>(null);
  const prevD2 = useRef<HTMLSpanElement | null>(null);
  const nextD1 = useRef<HTMLSpanElement | null>(null);
  const nextD2 = useRef<HTMLSpanElement | null>(null);

  const [clipRect, setClipRect] = useState({
    width: 374,
    height: 508,
    x: 772.75,
    y: 245.75,
  });

  useEffect(() => {
    const initial = pickNextSlide(SLIDES, usedSlides);
    usedSlides.push(initial);
    setActiveSlide(initial);
    if (slideRefs.current[initial]?.current) {
      animate(slideRefs.current[initial].current, { x: 0, zIndex: 1 });
    }
  }, [slideRefs, animate]);

  useEffect(() => {
    if (router.pathname === '/') {
      if (shouldCycle && isFirstRun) {
        cycleTimer = setInterval(() => {
          let next = activeSlide;
          while (next === activeSlide) {
            next = pickNextSlide(SLIDES, usedSlides);
          }
          usedSlides.push(next);
          setActiveSlide(next);
          if (usedSlides.length === SLIDES.length) usedSlides.length = 0;

          const nextEl = slideRefs.current[next]?.current;
          const prevEl = slideRefs.current[activeSlide]?.current;
          if (nextEl) {
            animate(nextEl, { x: ['100%', '0%'], zIndex: 3 }, { duration: 0.4, ease: 'easeInOut' });
            const nextInner = nextEl.querySelector('.js-image-inner');
            if (nextInner) {
              animate(nextInner, { x: ['-20%', '0%'] }, { duration: 0.4, ease: 'easeInOut', delay: 0 });
            }
          }
          if (prevEl) {
            animate(prevEl, { x: ['0%', '-100%'], zIndex: 2 }, { duration: 0.4, ease: 'easeInOut' });
            const prevInner = prevEl.querySelector('.js-image-inner');
            if (prevInner) {
              animate(prevInner, { x: ['0%', '20%'] }, { duration: 0.4, ease: 'easeInOut' });
            }
          }

          if (loaded) {
            if (cycleTimer) clearInterval(cycleTimer);
            shouldCycle = false;
            setDisplayPercent({ prev: displayPercent.next, next: 99 });
            setIntroIndex(next);
            isFirstRun = false;
          } else if (displayPercent.next === 0 && targetPercent.next === 99) {
            setDisplayPercent({ prev: 0, next: 45 });
          } else if (displayPercent.next === 45 && targetPercent.next === 99) {
            setDisplayPercent({ prev: 45, next: 72 });
          } else if (displayPercent.next === displayPercent.prev && displayPercent.next !== 99) {
            setDisplayPercent({ prev: displayPercent.next, next: displayPercent.next + 1 });
          } else {
            setDisplayPercent({ prev: displayPercent.next, next: targetPercent.next });
          }
          setFlipState(flipState === 0 ? 1 : 0);
        }, 1000);
      }
    } else {
      isFirstRun = false;
    }
    return () => {
      if (cycleTimer) clearInterval(cycleTimer);
    };
  }, [router.pathname, activeSlide, displayPercent, flipState, targetPercent, loaded, animate, slideRefs, setIntroIndex]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (displayPercent.prev !== displayPercent.next) {
        if (flipState === 0) {
          if (prevD1.current) animate(prevD1.current, { y: ['-101%', '0%'] }, { duration: 0.6, ease: 'circInOut' });
          if (prevD2.current) animate(prevD2.current, { y: ['-101%', '0%'] }, { duration: 0.6, ease: 'circInOut', delay: 0.05 });
          if (nextD1.current) animate(nextD1.current, { y: ['0%', '100%'] }, { duration: 0.4, ease: 'easeInOut' });
          if (nextD2.current) animate(nextD2.current, { y: ['0%', '100%'] }, { duration: 0.4, ease: 'easeInOut', delay: 0.05 });
        } else {
          if (nextD1.current) animate(nextD1.current, { y: ['-101%', '0%'] }, { duration: 0.4, ease: 'easeInOut' });
          if (nextD2.current) animate(nextD2.current, { y: ['-101%', '0%'] }, { duration: 0.4, ease: 'easeInOut', delay: 0.05 });
          if (prevD1.current) animate(prevD1.current, { y: ['0%', '100%'] }, { duration: 0.4, ease: 'easeInOut' });
          if (prevD2.current) animate(prevD2.current, { y: ['0%', '100%'] }, { duration: 0.4, ease: 'easeInOut', delay: 0.05 });
        }
      }
    }, 100);
    return () => clearTimeout(t);
  }, [displayPercent, flipState, animate]);

  useIsomorphicLayoutEffect(() => {
    const updateClip = () => {
      const w = sliderRef.current?.clientWidth || 374;
      const h = sliderRef.current?.clientHeight || 508;
      setClipRect({
        width: w,
        height: h,
        x: viewport.width / 2 - w / 2,
        y: viewport.height / 2 - h / 2,
      });
      if (wrapperRef.current) wrapperRef.current.style.opacity = '1';
    };
    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, []);

  const waitForMedia = useCallback(async (container: ParentNode = document) => {
    const imgs = Array.from(container.querySelectorAll('img:not(.lazy):not([loading="lazy"])'));
    const vids = Array.from(container.querySelectorAll('video:not(.lazy):not([loading="lazy"])'));
    const media = [...imgs, ...vids];
    if (!media.length) {
      setTargetPercent({ prev: 0, next: 99 });
      return;
    }
    let done = 0;
    await Promise.all(
      media.map((el) =>
        new Promise<void>((resolve) => {
          if (el instanceof HTMLImageElement) {
            if (el.complete) resolve();
            else {
              el.onload = () => resolve();
              el.onerror = () => resolve();
            }
          } else if (el instanceof HTMLVideoElement) {
            if (el.readyState === 4) resolve();
            else el.addEventListener('canplay', () => resolve(), { once: true });
          } else {
            resolve();
          }
        }).then(() => {
          done++;
          const pct = Math.round((done / media.length) * 99);
          setTargetPercent((prev) => ({ prev: pct === 99 ? 99 : prev.next, next: pct }));
        })
      )
    );
  }, []);

  const finishPreloader = useCallback(
    () =>
      new Promise<void>((resolve) => {
        if (router.pathname === '/') {
          setLoaded(true);
          setTimeout(() => {
            setIsLeaving(true);
            setPreloaderReady(true);
            setTimeout(() => {
              setHidden(true);
              document.documentElement.classList.remove('is-preloader');
              resolve();
            }, 1300);
          }, 2100);
        } else {
          setPreloaderReady(true);
          setTimeout(() => {
            setHidden(true);
            document.documentElement.classList.remove('is-preloader');
            resolve();
          }, 1300);
        }
      }),
    [setPreloaderReady, router.pathname]
  );

  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add('is-preloader');
    return () => {
      document.documentElement.classList.remove('is-preloader');
    };
  }, []);

  useEffect(() => {
    let active = true;
    waitForMedia(document.body)
      .then(() => new Promise<void>((r) => setTimeout(r, router.pathname === '/' ? 2000 : 0)))
      .then(() => {
        if (active) finishPreloader();
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={rootRef} className={classNames('preloader', { 'is-leaving': isLeaving })} hidden={hidden}>
      {router.pathname === '/' && (
        <div ref={wrapperRef} className="preloader__wrapper">
          <div className="visually-hidden">
            <svg width="1920" height="1000" viewBox="0 0 1920 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <clipPath ref={clipPathRef} className="preloader-clip-path" id="preloader-clip-path">
                  <rect x={clipRect.x} y={clipRect.y} width={clipRect.width} height={clipRect.height} />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="preloader__info">
            <div className="preloader__text">
              Opening new
              <br />
              opportunities
            </div>
            <div className="preloader__percent h4">
              <div className="preloader__percent-inner">
                <span className="preloader__percent-count-inner">
                  <span className="preloader__percent-count preloader__percent-count--prev">
                    <span ref={prevD1}>{flipState === 0 ? getDigit(displayPercent.next, 0) : getDigit(displayPercent.prev, 0)}</span>
                    <span ref={prevD2}>{flipState === 0 ? getDigit(displayPercent.next, 1) : getDigit(displayPercent.prev, 1)}</span>
                  </span>
                  <span className="preloader__percent-count preloader__percent-count--next">
                    <span ref={nextD1}>{flipState === 1 ? getDigit(displayPercent.next, 0) : getDigit(displayPercent.prev, 0)}</span>
                    <span ref={nextD2}>{flipState === 1 ? getDigit(displayPercent.next, 1) : getDigit(displayPercent.prev, 1)}</span>
                  </span>
                </span>
                %
              </div>
            </div>
          </div>
          <div className="preloader__inner parallax-slider">
            <div ref={sliderRef} className="preloader__slider">
              {SLIDES.map((slide, idx) => (
                <div key={idx} ref={slideRefs.current[idx]} className="preloader__item">
                  <div className="preloader__item-image-inner js-image-inner">
                    <Image
                      ref={imgRefs.current[idx]}
                      priority
                      src={`/img/preloader/intro-${slide + 1}.webp`}
                      alt=""
                      aria-hidden="true"
                      className="preloader__image"
                      width={2560}
                      height={1080}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
