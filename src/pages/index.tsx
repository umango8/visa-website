import React, { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { GetStaticProps } from 'next';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { AnimatePresence, motion, useAnimate, useScroll, useWillChange } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import SectionHeader from '@/components/common/SectionHeader';
import ServicesModal from '@/components/common/ServicesModal';
import Responsive from '@/components/ui/Responsive';
import SliderCtrls from '@/components/ui/SliderCtrls';
import Reveal from '@/components/ui/Reveal';
import ReviewsPopup from '@/components/popups/ReviewsPopup';
import { ArrowIcon, ArrowSmallIcon, HeroLogoIcon, PlaneIcon } from '@/components/icons';
import { HomePageAnimation } from '@/hooks/usePageAnimations';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { useNestedRefsArray, useRefsArray } from '@/hooks/useRefsArray';
import { useMounted, useParallax } from '@/hooks/useMotionHelpers';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { tp } from '@/lib/typograf';
import { HeroExperience } from '@/lib/HeroExperience';
import { useDevice, useIntroImageIndex } from '@/state/atoms';
import homeData from '@/data/pages/home.json';
import type {
  AdvantageItem,
  ArticlesResponse,
  ImageAsset,
  MountSliderItem,
  ReviewsResponse,
  ServiceListItem,
  ServicesResponse,
  SharedPageProps,
} from '@/types';

const AboutSection = dynamic(() => import('@/components/sections/home/AboutSection'));
const CountsSection = dynamic(() => import('@/components/sections/home/CountsSection'));
const ReviewsSection = dynamic(() => import('@/components/sections/home/ReviewsSection'));
const BlogSection = dynamic(() => import('@/components/sections/home/BlogSection'));

interface HomePageProps extends SharedPageProps {
  mainDescription?: string;
  mainVisasTitle?: string;
  mainVisasDescription?: string;
  visas?: ServicesResponse;
  mainCitizenshipTitle?: string;
  citizenship?: ServiceListItem | null;
  citizenshipList?: ServicesResponse;
  aboutTitle?: string;
  aboutDescr?: string;
  aboutCount?: number;
  aboutSubtitle?: string;
  aboutTitleText?: string;
  aboutImage?: ImageAsset | null;
  aboutCharacteristics?: AdvantageItem[];
  countsTitle?: string;
  countsDescription?: string;
  blogTitle?: string;
  blogSubtitle?: string;
  blogDescription?: string;
  reviews?: ReviewsResponse;
  posts?: ArticlesResponse;
  mountSlider?: MountSliderItem[];
}

function HeroSection({ description }: { description?: string }) {
  const [introIdx] = useIntroImageIndex();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const experienceRef = useRef<HeroExperience | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const mounted = useMounted();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 150);
  const willChange = useWillChange();
  const heroImage = `/img/preloader/intro-${introIdx + 1}.webp`;

  useEffect(() => {
    if (!experienceRef.current && canvasRef.current) {
      experienceRef.current = new HeroExperience(canvasRef.current, {
        activeImageSrc: imgSrc || '',
      });
    }
    return () => {
      if (experienceRef.current) {
        experienceRef.current.destroy();
        experienceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (experienceRef.current && imgSrc) {
      experienceRef.current.setTexture(imgSrc);
    }
  }, [imgSrc]);

  useEffect(() => {
    if (imgRef.current) {
      const nextSrc = imgRef.current.currentSrc || imgRef.current.src;
      if (nextSrc) setImgSrc(nextSrc);
    }
  }, [heroImage]);

  return (
    <section
      ref={sectionRef}
      className="intro js-section js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <div className="intro__pic">
        <AnimatePresence mode="wait">
          <motion.div
            className="citizenship-section__image-inner"
            style={mounted ? { y, willChange } : undefined}
          >
            <div className="counts-section__pic">
              <Image
                ref={imgRef}
                src={heroImage}
                alt=""
                aria-hidden="true"
                className="counts-section__image"
                fill
                sizes="100vw"
                priority
                onLoad={(e) => {
                  const loaded = e.currentTarget.currentSrc || e.currentTarget.src;
                  if (loaded) setImgSrc(loaded);
                }}
              />
            </div>
            <canvas ref={canvasRef} className="intro__image responsive__item js-intro-image" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="wrapper intro__inner">
        <div className="intro__center">
          {description && (
            <div className="intro__descr text-m js-main-text">{tp(description)}</div>
          )}
          <div className="intro__links">
            <div className="intro__links-item-inner">
              <Button
                tag={AppLink}
                href="/services/visa/"
                variant="bordered"
                className="intro__links-item text-s js-intro-link"
              >
                Visa
              </Button>
            </div>
            <div className="intro__links-item-inner">
              <div className="intro__links-item js-intro-link">
                <PlaneIcon />
              </div>
            </div>
            <div className="intro__links-item-inner">
              <Button
                tag={AppLink}
                href="/services/citizenship/"
                variant="bordered"
                className="intro__links-item text-s js-intro-link"
              >
                Citizenship
              </Button>
            </div>
            <div className="intro__links-item-inner">
              <Button
                tag={AppLink}
                href="/services/resident/"
                variant="bordered"
                className="intro__links-item text-s js-intro-link"
              >
                Residence permit
              </Button>
            </div>
          </div>
        </div>
        <div className="intro__logo js-main-logo">
          <HeroLogoIcon />
        </div>
      </div>
    </section>
  );
}

function VisasSlider({ visas = [] }: { visas?: ServiceListItem[] }) {
  const sliderBlockRef = useRef<HTMLDivElement>(null);
  const infoRefs = useRefsArray<HTMLDivElement>(visas);
  const descrRefs = useRefsArray<HTMLDivElement>(visas);
  const nameRefs = useRefsArray<HTMLDivElement>(visas);
  const utpRefs = useNestedRefsArray<HTMLDivElement>(visas.map(() => [null, null, null]));
  const [active, setActive] = useState(0);
  const [heights, setHeights] = useState({ info: 0, descr: 0 });
  const [, animate] = useAnimate();
  const [device] = useDevice();
  const mounted = useMounted();

  const { scrollYProgress } = useScroll({
    target: sliderBlockRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 70);
  const willChange = useWillChange();

  const handleSlideChange = (curr: number, prev: number) => {
    if (curr === prev) return;
    setActive(curr);
    if (!infoRefs.current[prev]?.current || !infoRefs.current[curr]?.current) return;

    const prevDescr = descrRefs.current[prev]?.current;
    if (prevDescr) {
      animate(prevDescr, { opacity: 0, y: 20 }, { duration: 0.6, ease: 'easeInOut' });
    }
    const currDescr = descrRefs.current[curr]?.current;
    if (currDescr) {
      animate(currDescr, { opacity: 1, y: 0 }, { duration: 0.6, ease: 'easeInOut', delay: 0.35 });
    }
    const prevName = nameRefs.current[prev]?.current;
    if (prevName) {
      animate(prevName, { y: '105%' }, { duration: 0.7, ease: 'easeInOut' });
    }
    const currName = nameRefs.current[curr]?.current;
    if (currName) {
      animate(currName, { y: ['-105%', '0%'] }, { duration: 0.7, ease: 'easeInOut', delay: 0.1 });
    }
    utpRefs.current[prev]?.forEach((r, idx) => {
      if (r?.current) {
        animate(r.current, { y: '105%' }, { duration: 0.7, ease: 'easeInOut', delay: 0.05 * idx });
      }
    });
    utpRefs.current[curr]?.forEach((r, idx) => {
      if (r?.current) {
        animate(
          r.current,
          { y: ['-105%', '0%'] },
          { duration: 0.7, ease: 'easeInOut', delay: 0.3 + 0.05 * idx }
        );
      }
    });
  };

  useIsomorphicLayoutEffect(() => {
    descrRefs.current.forEach((r, idx) => {
      if (idx > 0 && r.current) animate(r.current, { opacity: 0, y: 20 }, { duration: 0 });
    });
    nameRefs.current.forEach((r, idx) => {
      if (idx > 0 && r.current) animate(r.current, { y: '105%' }, { duration: 0 });
    });
    utpRefs.current.forEach((group, idx) => {
      if (idx > 0) {
        group.forEach((r) => {
          if (r?.current) animate(r.current, { y: '105%' }, { duration: 0 });
        });
      }
    });
  }, []);

  useIsomorphicLayoutEffect(() => {
    const fitTitles = () => {
      nameRefs.current.forEach((r) => {
        const el = r.current?.querySelector<HTMLElement>('.js-slide-name');
        if (el && r.current) {
          const boxW = r.current.offsetWidth;
          const textW = el.offsetWidth + 60;
          if (textW > boxW) {
            const fs = parseInt(window.getComputedStyle(el).fontSize, 10);
            el.style.fontSize = `${fs * (boxW / textW)}px`;
          } else {
            el.style.fontSize = '';
          }
        }
      });
    };
    fitTitles();
    window.addEventListener('resize', fitTitles);
    return () => window.removeEventListener('resize', fitTitles);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const measureHeights = () => {
      let maxInfo = 0;
      infoRefs.current.forEach((r) => {
        maxInfo = Math.max(maxInfo, r.current?.offsetHeight ?? 0);
      });
      let maxDescr = 0;
      descrRefs.current.forEach((r) => {
        maxDescr = Math.max(maxDescr, r.current?.offsetHeight ?? 0);
      });
      if (device === 'vertical-mobile') {
        setHeights({ info: maxInfo, descr: maxDescr });
      } else {
        const m = Math.max(maxInfo, maxDescr);
        setHeights({ info: m, descr: m });
      }
    };
    measureHeights();
    window.addEventListener('resize', measureHeights);
    return () => window.removeEventListener('resize', measureHeights);
  }, [device]);

  return (
    <div
      className="visas-section__inner"
      style={
        {
          '--height-info': `${heights.info}px`,
          '--height-descr': `${heights.descr}px`,
        } as CSSProperties
      }
    >
      <Reveal type="custom" maskAnimation>
        <div className="visas-section__item-left">
          {visas.length > 1 && (
            <div className="visas-section__pagination slider-pagination text-s js-visas-pagination" />
          )}
          <div className="visas-section__item-left-info">
            {visas.map((visa, idx) => (
              <div
                key={idx}
                ref={infoRefs.current[idx]}
                className={classNames('visas-section__item-left-inner', {
                  'is-active': idx === active,
                })}
              >
                <div className="visas-section__item-characteristics">
                  {visa.utp &&
                    visa.utp.length > 0 &&
                    visa.utp.map((u, uIdx) => (
                      <div key={uIdx} className="visas-section__item-characteristic">
                        <div className="visas-section__item-characteristic-label text-s">
                          {u.name}:
                        </div>
                        <div className="clip-inner">
                          <div
                            ref={utpRefs.current[idx]?.[uIdx]}
                            className="visas-section__item-characteristic-value text-xxl "
                          >
                            {tp(u.value)}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="visas-section__item-country clip-inner">
                  <div
                    ref={nameRefs.current[idx]}
                    className="visas-section__item-country-inner clip-item"
                  >
                    <Button
                      tag={AppLink}
                      href={`/services/visa/${visa.slug}`}
                      geometryVariant="arrow"
                      className="visas-section__item-link"
                      icon={<ArrowSmallIcon />}
                    >
                      <span className="h5 js-slide-name">{visa.name}</span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <div ref={sliderBlockRef} className="visas-section__slider-block">
        <Reveal type="custom">
          <div className="visas-section__slider parallax-slider">
            <AnimatePresence mode="wait">
              <motion.div
                className="visas-section__slider-container"
                style={mounted ? { y, willChange } : undefined}
              >
                <Swiper
                  modules={[Navigation, Pagination]}
                  slidesPerView={1}
                  pagination={{
                    type: 'fraction',
                    el: '.js-visas-pagination',
                    formatFractionCurrent: (n) => ('0' + n).slice(-2),
                    formatFractionTotal: (n) => ('0' + n).slice(-2),
                    renderFraction: (curr, total) =>
                      `<span class="${curr}"></span><span class="slider-pagination-total ${total}"></span>`,
                  }}
                  navigation={{
                    prevEl: '.js-visas-navigation .js-prev-slide',
                    nextEl: '.js-visas-navigation .js-next-slide',
                  }}
                  onSlideChange={(sw) => handleSlideChange(sw.realIndex, sw.previousRealIndex)}
                  speed={1000}
                  loop={visas.length > 1}
                  allowTouchMove={false}
                  className={classNames('visas-section__slider-swiper', {
                    'is-alone': visas.length === 1,
                  })}
                >
                  {visas.map((visa, idx) => (
                    <SwiperSlide key={idx} className="parallax-slider__slide">
                      <Responsive className="parallax-slider__inner">
                        {visa.picture?.src && (
                          <Image
                            src={visa.picture.src}
                            width={visa.picture.width}
                            height={visa.picture.height}
                            alt={visa.name || ''}
                            className="parallax-slider__image"
                            sizes="100vw"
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
        <div className="visas-section__item-right">
          <div className="visas-section__item-description-list">
            {visas.map(
              (visa, idx) =>
                visa.country_description && (
                  <div
                    key={idx}
                    ref={descrRefs.current[idx]}
                    className="visas-section__item-description text-l"
                  >
                    {tp(visa.country_description)}
                  </div>
                )
            )}
          </div>
          {visas.length > 1 && (
            <SliderCtrls className="visas-section__navigation js-visas-navigation" />
          )}
        </div>
      </Reveal>
    </div>
  );
}

interface VisasSectionProps {
  allSections: HTMLElement[];
  title?: string;
  description?: string;
  visas: ServicesResponse;
}

function VisasSection({ allSections, title, description, visas }: VisasSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section
      ref={sectionRef}
      className="visas-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionHeader
        sectionRef={sectionRef}
        allSections={allSections}
        title={title}
        description={description}
        count={visas.total}
        slug="/services/visa"
      />
      {visas.items && visas.items.length > 0 && <VisasSlider visas={visas.items.slice(0, 4)} />}
      {visas.items && visas.items.length > 4 && (
        <ServicesModal
          items={visas.items.slice(4, 12)}
          count={visas.total}
          title="All visas"
          typeService="visa"
        />
      )}
    </section>
  );
}

interface CitizenshipSectionProps {
  allSections: HTMLElement[];
  title?: string;
  citizenship?: ServiceListItem | null;
  items?: ServiceListItem[];
  count?: number;
}

function CitizenshipSection({
  allSections,
  title,
  citizenship,
  items,
  count,
}: CitizenshipSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const linkTextRef = useRef<HTMLSpanElement>(null);
  useSplitReveal(linkTextRef);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 100);
  const willChange = useWillChange();
  const mounted = useMounted();

  return (
    <section
      ref={sectionRef}
      className="citizenship-section wrapper js-section js-header-theme-trigger section-light js-page-content"
      data-theme="light"
    >
      <SectionHeader
        sectionRef={sectionRef}
        allSections={allSections}
        title={title}
        description={citizenship?.index_description}
      >
        <div className="citizenship-section__characterstics characterstics-list">
          {citizenship?.utp &&
            citizenship.utp.length > 0 &&
            citizenship.utp.map((u, idx) => (
              <div key={idx} className="citizenship-section__characterstic-item characterstic-item">
                <div className="characterstic-item__label text-s">{u.name}:</div>
                <div className="characterstic-item__value text-xxl">{tp(u.value)}</div>
              </div>
            ))}
        </div>
      </SectionHeader>
      {citizenship?.slug && (
        <div className="citizenship-section__link h1">
          <Button
            tag={AppLink}
            href={`/services/citizenship/${citizenship.slug}`}
            geometryVariant="arrow"
            icon={<ArrowIcon />}
          >
            <span className="h1" ref={linkTextRef}>
              Romania
            </span>
          </Button>
        </div>
      )}
      {items && items.length > 0 && (
        <ServicesModal
          items={items}
          count={count}
          title="All <br /> citizenship"
          typeService="citizenship"
        />
      )}
      <Reveal type="custom">
        <div className="citizenship-section__image-block">
          <AnimatePresence mode="wait">
            <motion.div
              className="citizenship-section__image-inner"
              style={mounted ? { y, willChange } : undefined}
            >
              <Image
                src="/img/citizenship.webp"
                alt=""
                aria-hidden="true"
                className="citizenship-section__image"
                fill
                sizes="100vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

export default function HomePage(props: HomePageProps) {
  const {
    mainDescription,
    mainVisasTitle,
    mainVisasDescription,
    visas,
    mainCitizenshipTitle,
    citizenship,
    citizenshipList,
    aboutTitle,
    aboutDescr,
    aboutCount,
    aboutSubtitle,
    aboutTitleText,
    aboutImage,
    aboutCharacteristics,
    countsTitle,
    countsDescription,
    blogTitle,
    blogSubtitle,
    blogDescription,
    reviews,
    posts,
    mountSlider,
    reviewsResponse,
  } = props;

  const [allSections, setAllSections] = useState<HTMLElement[]>([]);
  const router = useRouter();

  useIsomorphicLayoutEffect(() => {
    setAllSections(Array.from(document.querySelectorAll<HTMLElement>('.js-section')));
  }, [router.pathname]);

  const textReviews = reviews?.items ? reviews.items.filter((r) => r.text && r.text !== '') : [];

  return (
    <PageWrapper>
      <PreloaderGate>
        <HomePageAnimation />
      </PreloaderGate>
      <h1 className="visually-hidden">GlobalPath Visa Center</h1>
      <HeroSection description={mainDescription} />
      {visas?.items && visas.items.length > 0 && (
        <VisasSection
          title={mainVisasTitle}
          description={mainVisasDescription}
          visas={visas}
          allSections={allSections}
        />
      )}
      <CitizenshipSection
        title={mainCitizenshipTitle}
        allSections={allSections}
        citizenship={citizenship}
        count={citizenshipList?.total}
        items={citizenshipList?.items}
      />
      <AboutSection
        title={aboutTitle}
        description={aboutSubtitle}
        count={aboutCount}
        subtitle="Visa Agency"
        text={aboutTitleText}
        textFull={aboutDescr}
        image={aboutImage}
        characteristics={aboutCharacteristics}
        allSections={allSections}
      />
      <CountsSection title={countsTitle} description={countsDescription} counts={mountSlider} />
      {reviews?.items && textReviews.length > 0 && (
        <ReviewsSection count={reviews.items.length} reviews={textReviews.slice(0, 4)} />
      )}
      {posts?.items && posts.items.length > 0 && (
        <BlogSection
          title={blogTitle}
          subtitle={blogSubtitle}
          description={blogDescription}
          count={posts.total}
          posts={posts.items}
          allSections={allSections}
        />
      )}
      {reviewsResponse?.items && reviewsResponse.items.length > 0 && (
        <ReviewsPopup reviewsResponse={reviewsResponse} />
      )}
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  return {
    props: homeData as HomePageProps,
  };
};
