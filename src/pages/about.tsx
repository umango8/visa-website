import React, {
  Fragment,
  useCallback,
  useEffect,
  useInsertionEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';
import type { GetStaticProps } from 'next';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { AnimatePresence, motion, useAnimate, useScroll, useWillChange } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Controller, Navigation } from 'swiper/modules';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import BackLink from '@/components/ui/BackLink';
import SectionNumber from '@/components/common/SectionNumber';
import Responsive from '@/components/ui/Responsive';
import SliderCtrls from '@/components/ui/SliderCtrls';
import Reveal from '@/components/ui/Reveal';
import ReviewsPopup from '@/components/popups/ReviewsPopup';
import { GlobeIcon, PlaneIcon } from '@/components/icons';
import { AboutPageAnimation } from '@/hooks/usePageAnimations';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { useRefsArray } from '@/hooks/useRefsArray';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { useParallax } from '@/hooks/useMotionHelpers';
import { tp } from '@/lib/typograf';
import { viewport } from '@/lib/viewport';
import { useDevice, useHeaderTheme } from '@/state/atoms';
import aboutData from '@/data/pages/about.json';
import type {
  AdvantageItem,
  GalleryGroup,
  GalleryNumber,
  ImageAsset,
  ReviewsResponse,
  ServiceGroup,
  SharedPageProps,
  TeamMember,
} from '@/types';

const ExperienceSection = dynamic(() => import('@/components/sections/about/ExperienceSection'));
const ReviewsAboutSection = dynamic(
  () => import('@/components/sections/about/ReviewsAboutSection')
);
const GallerySection = dynamic(() => import('@/components/sections/about/GallerySection'));
const ActionSection = dynamic(() => import('@/components/sections/about/ActionSection'));

interface ClipState {
  clipTransformY: number;
  clipScale: number;
  clipTextBottomPosition: number;
}

function IntroAbout({ text, textRow = [] }: { text?: string; textRow?: string[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const maskTextRef = useRef<HTMLDivElement>(null);
  const [device] = useDevice();
  const rowRefs = useRefsArray<HTMLParagraphElement>(textRow);

  let mode: 'desktop' | 'tablet' | 'mobile' = 'desktop';
  if (device === 'vertical-mobile') mode = 'mobile';
  else if (device === 'horizontal-mobile' || device === 'vertical-tablet') mode = 'tablet';

  const baseW = mode === 'mobile' ? 375 : mode === 'tablet' ? 768 : 1920;
  const baseH = mode === 'mobile' ? 1100 : mode === 'tablet' ? 1024 : 1000;
  const winH = mode === 'mobile' ? 230 : mode === 'tablet' ? 300 : 400;
  const winBottom = mode === 'mobile' ? 53 : mode === 'tablet' ? 44 : 70;

  const computeClip = useCallback((): ClipState => {
    const scale = viewport.width / baseW;
    const transformY = viewport.height - scale * baseH;
    const textBottom = (winH / 2 + winBottom) * scale;
    return { clipTransformY: transformY, clipScale: scale, clipTextBottomPosition: textBottom };
  }, [baseW, baseH, winH, winBottom]);

  const [clip, setClip] = useState<ClipState | null>(null);
  const clipVals = clip || { clipTransformY: -40, clipScale: 1, clipTextBottomPosition: 270 };

  useEffect(() => {
    const update = () => {
      if (window.innerWidth > 0 && window.innerHeight > 0) setClip(computeClip());
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [computeClip]);

  useIsomorphicLayoutEffect(() => {
    if (!clip) return;
    const el = maskTextRef.current;
    const distFromBottom = viewport.height - (el?.getBoundingClientRect().top ?? 0);
    if (distFromBottom && el) {
      el.style.setProperty(
        '--transform-position',
        `${distFromBottom - clip.clipTextBottomPosition}px`
      );
    }
    rowRefs.current.forEach((r) => {
      const span = r.current?.querySelector<HTMLElement>('.js-text-row-content');
      if (span && r.current) r.current.style.setProperty('--width', `${span.offsetWidth}px`);
    });
    return () => {
      el?.style.setProperty('--transform-position', '0px');
      rowRefs.current.forEach((r) => r.current?.style.setProperty('--width', '0px'));
    };
  }, [clip?.clipTextBottomPosition]);

  const [isMask, setIsMask] = useState(true);
  const { scrollYProgress } = useScroll({
    target: mode === 'mobile' ? wrapperRef : sectionRef,
    offset: ['start start', 'end start'],
  });
  const [, setHeaderTheme] = useHeaderTheme();

  useInsertionEffect(
    () =>
      scrollYProgress.on('change', (val) => {
        setIsMask(val === 0);
        setHeaderTheme(val === 0 ? 'dark' : 'light');
      }),
    [scrollYProgress, setHeaderTheme]
  );

  return (
    <section ref={sectionRef} className="intro-about js-header-theme-trigger js-page-content">
      <div className="intro-about__inner">
        <div className={classNames('intro-about__content wrapper', { 'is-mask': isMask })}>
          <div className="intro-about__back">
            <div className="js-about-back">
              <BackLink />
            </div>
          </div>
          {text && (
            <div className="intro-about__text text-m">
              <div className="js-about-content">{tp(text)}</div>
            </div>
          )}
          <div className="clip-inner intro-about__title h1">
            <div className="js-about-title">GlobalPath Visa Center</div>
          </div>
          <div ref={maskTextRef} className="intro-about__mask-text">
            {textRow &&
              textRow.length > 0 &&
              textRow.map((row, idx) => (
                <p key={idx} ref={rowRefs.current[idx]} className="intro-about__mask-text-item">
                  <span
                    className="js-text-row-content"
                    dangerouslySetInnerHTML={{
                      __html: (idx === 1 ? '&nbsp;' : '') + row + (idx === 1 ? '&nbsp;' : ''),
                    }}
                  />
                </p>
              ))}
          </div>
        </div>
        <div ref={wrapperRef} className="intro-about__wrapper">
          <div className="intro-about__pic">
            <Image
              src="/img/about/intro.webp"
              alt="GlobalPath Visa Center"
              className="intro-about__image js-about-image"
              sizes="(max-width: 1024px) 150vw, 100vw"
              priority
              fill
            />
          </div>
          <div className="intro-about__mask visually-hidden">
            {mode === 'desktop' && (
              <svg
                width="1920"
                height="1000"
                viewBox="0 0 1920 1000"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath
                    className={classNames('about-clip-path', { 'is-mask': isMask })}
                    id="about-clip-path"
                    transform={`scale(${clipVals.clipScale}) translate(0 ${clipVals.clipTransformY})`}
                  >
                    <path
                      className="about-mask-item"
                      d="M105 698.5C105 677.6 105 667.15 106.237 658.386C114.087 602.784 157.784 559.087 213.386 551.237C222.15 550 232.6 550 253.5 550C274.4 550 284.85 550 293.614 551.237C349.216 559.087 392.913 602.784 400.763 658.386C402 667.15 402 677.6 402 698.5V801.5C402 822.4 402 832.85 400.763 841.614C392.913 897.216 349.216 940.913 293.614 948.763C284.85 950 274.4 950 253.5 950C232.6 950 222.15 950 213.386 948.763C157.784 940.913 114.087 897.216 106.237 841.614C105 832.85 105 822.4 105 801.5V698.5Z"
                      fill="#D9D9D9"
                    />
                    <path
                      className="about-mask-item"
                      d="M458 698.5C458 677.6 458 667.15 459.237 658.386C467.087 602.784 510.784 559.087 566.386 551.237C575.15 550 585.6 550 606.5 550C627.4 550 637.85 550 646.614 551.237C702.216 559.087 745.913 602.784 753.763 658.386C755 667.15 755 677.6 755 698.5V801.5C755 822.4 755 832.85 753.763 841.614C745.913 897.216 702.216 940.913 646.614 948.763C637.85 950 627.4 950 606.5 950C585.6 950 575.15 950 566.386 948.763C510.784 940.913 467.087 897.216 459.237 841.614C458 832.85 458 822.4 458 801.5V698.5Z"
                      fill="#D9D9D9"
                    />
                    <path
                      className="about-mask-item"
                      d="M811 699C811 677.635 811 666.952 812.293 657.998C820.274 602.708 863.708 559.274 918.998 551.293C927.952 550 938.635 550 960 550C981.365 550 992.048 550 1001 551.293C1056.29 559.274 1099.73 602.708 1107.71 657.998C1109 666.952 1109 677.635 1109 699V801C1109 822.365 1109 833.048 1107.71 842.002C1099.73 897.292 1056.29 940.726 1001 948.707C992.048 950 981.365 950 960 950C938.635 950 927.952 950 918.998 948.707C863.708 940.726 820.274 897.292 812.293 842.002C811 833.048 811 822.365 811 801V699Z"
                      fill="#D9D9D9"
                    />
                    <path
                      className="about-mask-item"
                      d="M1165 698.5C1165 677.6 1165 667.15 1166.24 658.386C1174.09 602.784 1217.78 559.087 1273.39 551.237C1282.15 550 1292.6 550 1313.5 550C1334.4 550 1344.85 550 1353.61 551.237C1409.22 559.087 1452.91 602.784 1460.76 658.386C1462 667.15 1462 677.6 1462 698.5V801.5C1462 822.4 1462 832.85 1460.76 841.614C1452.91 897.216 1409.22 940.913 1353.61 948.763C1344.85 950 1334.4 950 1313.5 950C1292.6 950 1282.15 950 1273.39 948.763C1217.78 940.913 1174.09 897.216 1166.24 841.614C1165 832.85 1165 822.4 1165 801.5V698.5Z"
                      fill="#D9D9D9"
                    />
                    <path
                      className="about-mask-item"
                      d="M1518 698.5C1518 677.6 1518 667.15 1519.24 658.386C1527.09 602.784 1570.78 559.087 1626.39 551.237C1635.15 550 1645.6 550 1666.5 550C1687.4 550 1697.85 550 1706.61 551.237C1762.22 559.087 1805.91 602.784 1813.76 658.386C1815 667.15 1815 677.6 1815 698.5V801.5C1815 822.4 1815 832.85 1813.76 841.614C1805.91 897.216 1762.22 940.913 1706.61 948.763C1697.85 950 1687.4 950 1666.5 950C1645.6 950 1635.15 950 1626.39 948.763C1570.78 940.913 1527.09 897.216 1519.24 841.614C1518 832.85 1518 822.4 1518 801.5V698.5Z"
                      fill="#D9D9D9"
                    />
                  </clipPath>
                </defs>
              </svg>
            )}
            {mode === 'tablet' && (
              <svg
                width="768"
                height="1024"
                viewBox="0 0 768 1024"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath
                    className={classNames('about-clip-path', { 'is-mask': isMask })}
                    id="about-clip-path"
                    transform={`scale(${clipVals.clipScale}) translate(0 ${clipVals.clipTransformY})`}
                  >
                    <rect
                      className="about-mask-item"
                      x="25.6116"
                      y="690.5"
                      width="221.222"
                      height="299"
                      rx="87.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                    <rect
                      className="about-mask-item"
                      x="273.389"
                      y="690.5"
                      width="221.222"
                      height="299"
                      rx="87.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                    <rect
                      className="about-mask-item"
                      x="521.166"
                      y="690.5"
                      width="221.222"
                      height="299"
                      rx="87.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                  </clipPath>
                </defs>
              </svg>
            )}
            {mode === 'mobile' && (
              <svg
                width="375"
                height="812"
                viewBox="0 0 375 812"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath
                    className={classNames('about-clip-path', { 'is-mask': isMask })}
                    id="about-clip-path"
                    transform={`scale(${clipVals.clipScale})`}
                  >
                    <rect
                      className="about-mask-item"
                      x="102.5"
                      y="41.5002"
                      width="169"
                      height="229"
                      rx="69.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                    <rect
                      className="about-mask-item"
                      x="102.5"
                      y="291.5"
                      width="169"
                      height="229"
                      rx="69.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                    <rect
                      className="about-mask-item"
                      x="102.5"
                      y="541.5"
                      width="169"
                      height="229"
                      rx="69.4998"
                      fill="#D9D9D9"
                      stroke="white"
                      strokeWidth="1.00047"
                    />
                  </clipPath>
                </defs>
              </svg>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function AdvantageCard({ item }: { item: AdvantageItem }) {
  return (
    <div className="advantage-about-item">
      <div className="advantage-about-item__name text-xl">{tp(item.name)}</div>
      <div className="advantage-about-item__descr text-m">{tp(item.description)}</div>
    </div>
  );
}

function AdvantageImage({ image }: { image: ImageAsset }) {
  return (
    <div className="advantage-about-item advantage-about-item--image">
      <div className="advantage-about-item__pic">
        <Image
          src={image.src}
          alt={image.alt || ''}
          className="advantage-about-item__image responsive__item"
          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 70vw, 40vw"
          fill
        />
      </div>
    </div>
  );
}

interface AdvantagesSectionProps {
  allSections: HTMLElement[];
  title?: string;
  descr?: string;
  image?: ImageAsset | null;
  list?: AdvantageItem[];
}

function AdvantagesSection({
  allSections,
  title,
  descr,
  image,
  list = [],
}: AdvantagesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);
  const [device] = useDevice();
  const isSlider = device === 'desktop' && list.length > 3;

  return (
    <section
      ref={sectionRef}
      className="info-section detail-section advantages-about section-light wrapper js-section js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      {title && (
        <h2 ref={titleRef} className="info-section__title info-section__title--lg h4">
          {tp(title)}
          <span className="info-section__title-icons">
            <span className="info-section__title-icon">
              <PlaneIcon />
            </span>
            <span className="info-section__title-icon">
              <GlobeIcon />
            </span>
          </span>
        </h2>
      )}
      {descr && (
        <Reveal>
          <div className="advantages-about__descr text-m">{tp(descr)}</div>
        </Reveal>
      )}
      <div className="advantages-about__container">
        {isSlider ? (
          <Swiper
            className="advantages-about__slider cursor-slider js-cursor-slider"
            slidesPerView={4}
            speed={1000}
            loop
            spaceBetween={20}
          >
            {list.flatMap((item, idx) => {
              const slides = [
                <SwiperSlide key={`adv-${idx}`} className="advantage-about-slide">
                  <Reveal>
                    <AdvantageCard item={item} />
                  </Reveal>
                </SwiperSlide>,
              ];
              if (idx === 1 && image?.src) {
                slides.push(
                  <SwiperSlide
                    key="adv-pic"
                    className="advantage-about-slide advantage-about-slide--pic"
                  >
                    <Reveal>
                      <AdvantageImage image={image} />
                    </Reveal>
                  </SwiperSlide>
                );
              }
              return slides;
            })}
          </Swiper>
        ) : (
          <div className="advantages-about__list">
            {list.map((item, idx) => (
              <Fragment key={idx}>
                <Reveal>
                  <AdvantageCard item={item} />
                </Reveal>
                {idx === 1 && image?.src && (
                  <Reveal>
                    <AdvantageImage image={image} />
                  </Reveal>
                )}
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TeamSlider({ team = [] }: { team?: TeamMember[] }) {
  const sliderBlockRef = useRef<HTMLDivElement>(null);
  const nameRefs = useRefsArray<HTMLDivElement>(team);
  const posRefs = useRefsArray<HTMLDivElement>(team);
  const descrRefs = useRefsArray<HTMLDivElement>(team);
  const expRefs = useRefsArray<HTMLDivElement>(team);
  const countryRefs = useRefsArray<HTMLDivElement>(team);
  const [active, setActive] = useState(0);
  const [descrHeight, setDescrHeight] = useState(0);
  const [, animate] = useAnimate();
  const { scrollYProgress } = useScroll({
    target: sliderBlockRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 50);
  const willChange = useWillChange();
  const [leftSwiper, setLeftSwiper] = useState<SwiperInstance | null>(null);

  const leftImages: Partial<ImageAsset>[] = team.map((m) => m.images?.[0] || {});
  const rightImages: Partial<ImageAsset>[] = team.map((m) => m.images?.[1] || {});

  const hideList = (refs: RefObject<HTMLDivElement>[]) => {
    refs.forEach((r, idx) => {
      if (idx > 0 && r.current) animate(r.current, { y: '105%' }, { duration: 0 });
    });
  };
  const slideOut = (el: HTMLDivElement | null | undefined) => {
    if (el) animate(el, { y: '105%' }, { duration: 0.7, ease: 'easeInOut' });
  };
  const slideIn = (el: HTMLDivElement | null | undefined) => {
    if (el) animate(el, { y: ['-105%', '0%'] }, { duration: 0.7, ease: 'easeInOut', delay: 0.1 });
  };

  const handleSlideChange = (curr: number, prev: number) => {
    if (curr === prev) return;
    setActive(curr);
    const prevDescr = descrRefs.current[prev]?.current;
    if (prevDescr) {
      animate(prevDescr, { opacity: 0, y: 20 }, { duration: 0.6, ease: 'easeInOut' });
    }
    const currDescr = descrRefs.current[curr]?.current;
    if (currDescr) {
      animate(currDescr, { opacity: 1, y: 0 }, { duration: 0.6, ease: 'easeInOut', delay: 0.35 });
    }
    slideOut(nameRefs.current[prev]?.current);
    slideOut(posRefs.current[prev]?.current);
    slideOut(expRefs.current[prev]?.current);
    slideOut(countryRefs.current[prev]?.current);
    slideIn(nameRefs.current[curr]?.current);
    slideIn(posRefs.current[curr]?.current);
    slideIn(expRefs.current[curr]?.current);
    slideIn(countryRefs.current[curr]?.current);
  };

  useIsomorphicLayoutEffect(() => {
    descrRefs.current.forEach((r, idx) => {
      if (idx > 0 && r.current) animate(r.current, { opacity: 0, y: 20 }, { duration: 0 });
    });
    hideList(nameRefs.current);
    hideList(posRefs.current);
    hideList(expRefs.current);
    hideList(countryRefs.current);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      let maxH = 0;
      descrRefs.current.forEach((r) => {
        maxH = Math.max(maxH, r.current?.offsetHeight ?? 0);
      });
      setDescrHeight(maxH);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <div
      className="team-section__inner"
      style={{ '--height-descr': `${descrHeight}px` } as CSSProperties}
    >
      <Reveal type="custom" maskAnimation>
        <div className="team-section__item-left">
          <div className="team-section__item-left-info">
            {team.map((member, idx) => (
              <div
                key={idx}
                className={classNames('team-section__item-left-inner', {
                  'is-active': idx === active,
                })}
              >
                <div className="team-section__item-left-info-row">
                  <div className="team-section__item-name clip-inner text-l">
                    <div
                      ref={nameRefs.current[idx]}
                      className="team-section__item-name-inner clip-item"
                    >
                      {member.name}
                    </div>
                  </div>
                  <div className="team-section__item-post clip-inner text-m">
                    <div
                      ref={posRefs.current[idx]}
                      className="team-section__item-post-inner clip-item"
                    >
                      {member.position}
                    </div>
                  </div>
                </div>
                <div ref={descrRefs.current[idx]} className="team-section__item-descr text-l">
                  {tp(member.description)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <div ref={sliderBlockRef} className="team-section__slider-block">
        <Reveal type="custom">
          <div className="team-section__slider team-section__slider--main parallax-slider">
            <AnimatePresence mode="wait">
              <motion.div className="team-section__slider-container" style={{ y, willChange }}>
                <Swiper
                  modules={[Navigation, Controller]}
                  controller={{ control: leftSwiper && !leftSwiper.destroyed ? leftSwiper : null }}
                  slidesPerView={1}
                  navigation={{
                    prevEl: '.js-team-navigation .js-prev-slide',
                    nextEl: '.js-team-navigation .js-next-slide',
                  }}
                  onSlideChange={(sw) => handleSlideChange(sw.realIndex, sw.previousRealIndex)}
                  speed={1000}
                  loop={team.length > 1}
                  allowTouchMove={false}
                  className="team-section__slider-swiper"
                >
                  {team.map((member, idx) => (
                    <SwiperSlide key={idx} className="parallax-slider__slide">
                      <Responsive className="parallax-slider__inner">
                        {member.photo?.src && (
                          <Image
                            src={member.photo.src}
                            width={member.photo.width}
                            height={member.photo.height}
                            alt={member.name || ''}
                            className="parallax-slider__image"
                            sizes="80vw"
                          />
                        )}
                      </Responsive>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
        <Reveal type="custom">
          <div className="team-section__slider team-section__slider--left parallax-slider">
            <AnimatePresence mode="wait">
              <motion.div className="team-section__slider-container" style={{ y, willChange }}>
                <Swiper
                  onSwiper={setLeftSwiper}
                  slidesPerView={1}
                  speed={1000}
                  loop={leftImages.length > 1}
                  allowTouchMove={false}
                  className="team-section__slider-swiper"
                >
                  {leftImages.map((img, idx) => (
                    <SwiperSlide key={idx} className="parallax-slider__slide">
                      <Responsive className="parallax-slider__inner">
                        {img.src && (
                          <Image
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt={img.alt || ''}
                            className="parallax-slider__image"
                            sizes="80vw"
                          />
                        )}
                      </Responsive>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
        <Reveal type="custom">
          <div className="team-section__slider team-section__slider--right parallax-slider">
            <AnimatePresence mode="wait">
              <motion.div className="team-section__slider-container" style={{ y, willChange }}>
                <Swiper
                  modules={[Navigation]}
                  slidesPerView={1}
                  speed={1000}
                  loop={rightImages.length > 1}
                  allowTouchMove={false}
                  className="team-section__slider-swiper"
                  navigation={{
                    prevEl: '.js-team-navigation .js-prev-slide',
                    nextEl: '.js-team-navigation .js-next-slide',
                  }}
                >
                  {rightImages.map((img, idx) => (
                    <SwiperSlide key={idx} className="parallax-slider__slide">
                      <Responsive className="parallax-slider__inner">
                        {img.src && (
                          <Image
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt={img.alt || ''}
                            className="parallax-slider__image"
                            sizes="80vw"
                          />
                        )}
                      </Responsive>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
      <Reveal type="custom">
        <div className="team-section__item-right">
          {team.map((member, idx) => (
            <div
              key={idx}
              className={classNames('team-section__item-right-inner', {
                'is-active': idx === active,
              })}
            >
              <div className="team-section__item-right-info">
                <div className="team-section__item-info-label text-s">Work experience:</div>
                <div className="team-section__item-info clip-inner text-m">
                  <div
                    ref={expRefs.current[idx]}
                    className="team-section__item-info-inner clip-item"
                  >
                    {member.experience}
                  </div>
                </div>
              </div>
              <div className="team-section__item-right-info">
                <div className="team-section__item-info-label text-s">Favorite country:</div>
                <div className="team-section__item-info clip-inner text-m">
                  <div
                    ref={countryRefs.current[idx]}
                    className="team-section__item-info-inner clip-item"
                  >
                    {member.country}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      {team.length > 1 && <SliderCtrls className="team-section__navigation js-team-navigation" />}
    </div>
  );
}

function TeamSection({ allSections, team }: { allSections: HTMLElement[]; team: TeamMember[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section
      ref={sectionRef}
      className="info-section detail-section section-gray wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title info-section__title--lg h4">
        Our
        <br />
        team
      </h2>
      <div className="team-content">
        <TeamSlider team={team} />
      </div>
    </section>
  );
}

interface AboutPageProps extends SharedPageProps {
  introText?: string;
  introTextRow?: string[];
  advantagesTitle?: string;
  advantagesDescr?: string;
  advantagesImage?: ImageAsset | null;
  advantagesList?: AdvantageItem[];
  team?: TeamMember[];
  experienceText?: string;
  experienceImage?: ImageAsset | null;
  reviews?: ReviewsResponse;
  actionImage?: ImageAsset | null;
  gallery?: GalleryGroup[];
  galleryText?: string;
  galleryNumbers?: GalleryNumber[];
  servicesArray?: ServiceGroup[];
}

export default function AboutPage(props: AboutPageProps) {
  const {
    breadcrumbs,
    introText,
    introTextRow,
    advantagesTitle,
    advantagesDescr,
    advantagesImage,
    advantagesList,
    team,
    experienceText,
    experienceImage,
    article,
    reviews,
    actionImage,
    gallery,
    galleryText,
    galleryNumbers,
    serviceTypes,
    servicesArray,
    reviewsResponse,
  } = props;

  const [allSections, setAllSections] = useState<HTMLElement[]>([]);
  const router = useRouter();

  useIsomorphicLayoutEffect(() => {
    setAllSections(Array.from(document.querySelectorAll<HTMLElement>('.js-section')));
  }, [router.pathname]);

  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <AboutPageAnimation />
      </PreloaderGate>
      <h1 className="visually-hidden">Контакты</h1>
      <IntroAbout text={introText} textRow={introTextRow} />
      {advantagesList && advantagesList.length > 0 && (
        <AdvantagesSection
          title={advantagesTitle}
          descr={advantagesDescr}
          image={advantagesImage}
          list={advantagesList}
          allSections={allSections}
        />
      )}
      {team && team.length > 0 && <TeamSection team={team} allSections={allSections} />}
      {experienceText && experienceImage?.src && (
        <ExperienceSection title={experienceText} image={experienceImage} article={article} />
      )}
      {gallery && gallery.length > 0 && (
        <GallerySection gallery={gallery} text={galleryText} numbers={galleryNumbers} />
      )}
      {reviews?.items && reviews.items.length > 0 && (
        <ReviewsAboutSection
          allSections={allSections}
          count={reviews.items.length}
          reviews={reviews.items.slice(0, 10)}
        />
      )}
      {actionImage?.src && serviceTypes && servicesArray && (
        <ActionSection
          image={actionImage}
          serviceTypes={serviceTypes}
          servicesArray={servicesArray}
        />
      )}
      {reviewsResponse?.items && reviewsResponse.items.length > 0 && (
        <ReviewsPopup reviewsResponse={reviewsResponse} />
      )}
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<AboutPageProps> = async () => {
  return {
    props: aboutData as AboutPageProps,
  };
};
