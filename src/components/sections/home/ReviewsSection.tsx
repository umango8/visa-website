import React, { useState, type RefObject } from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import { useAnimate } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import Button from '@/components/ui/Button';
import Responsive from '@/components/ui/Responsive';
import SliderCtrls from '@/components/ui/SliderCtrls';
import Reveal from '@/components/ui/Reveal';
import { ArrowSmallIcon } from '@/components/icons';
import { useRefsArray } from '@/hooks/useRefsArray';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { tp } from '@/lib/typograf';
import { POPUP_REVIEWS, usePopups } from '@/state/atoms';
import type { ReviewItem } from '@/types';

export interface ReviewsSectionProps {
  count?: number;
  reviews?: ReviewItem[];
}

export default function ReviewsSection({ count, reviews = [] }: ReviewsSectionProps) {
  const textRefs = useRefsArray<HTMLDivElement>(reviews);
  const nameRefs = useRefsArray<HTMLDivElement>(reviews);
  const cityRefs = useRefsArray<HTMLDivElement>(reviews);
  const serviceRefs = useRefsArray<HTMLDivElement>(reviews);
  const { openPopup } = usePopups();
  const [active, setActive] = useState(0);
  const [, animate] = useAnimate();

  const hideList = (refs: RefObject<HTMLDivElement>[]) => {
    refs.forEach((ref, idx) => {
      if (idx > 0 && ref.current) animate(ref.current, { y: '105%' }, { duration: 0 });
    });
  };
  const slideOut = (el: HTMLDivElement | null | undefined) => {
    if (el) animate(el, { y: '105%' }, { duration: 0.6, ease: 'easeInOut' });
  };
  const slideIn = (el: HTMLDivElement | null | undefined) => {
    if (el) animate(el, { y: ['-105%', '0%'] }, { duration: 0.6, ease: 'easeInOut' });
  };

  const handleSlideChange = (curr: number, prev: number) => {
    if (curr === prev) return;
    setActive(curr);
    const prevText = textRefs.current[prev]?.current;
    if (prevText) {
      animate(prevText, { opacity: 0, y: 20 }, { duration: 0.6, ease: 'easeInOut' });
    }
    const currText = textRefs.current[curr]?.current;
    if (currText) {
      animate(currText, { opacity: 1, y: 0 }, { duration: 0.6, ease: 'easeInOut', delay: 0.35 });
    }
    slideOut(nameRefs.current[prev]?.current);
    slideOut(cityRefs.current[prev]?.current);
    slideOut(serviceRefs.current[prev]?.current);
    slideIn(nameRefs.current[curr]?.current);
    slideIn(cityRefs.current[curr]?.current);
    slideIn(serviceRefs.current[curr]?.current);
  };

  useIsomorphicLayoutEffect(() => {
    textRefs.current.forEach((ref, idx) => {
      if (idx > 0 && ref.current) animate(ref.current, { opacity: 0, y: 20 }, { duration: 0 });
    });
    hideList(nameRefs.current);
    hideList(cityRefs.current);
    hideList(serviceRefs.current);
  }, []);

  return (
    <section className="reviews-section wrapper js-section js-header-theme-trigger js-page-content">
      {reviews.length > 1 && (
        <Reveal>
          <div className="reviews-section__pagination slider-pagination text-s js-reviews-pagination" />
        </Reveal>
      )}
      <div className="reviews-section__slider">
        <Reveal type="custom">
          <Swiper
            modules={[Navigation, Pagination, EffectFade]}
            slidesPerView={1}
            pagination={{
              type: 'fraction',
              el: '.js-reviews-pagination',
              formatFractionCurrent: (n) => ('0' + n).slice(-2),
              formatFractionTotal: (n) => ('0' + n).slice(-2),
              renderFraction: (curr, total) =>
                `<span class="${curr}"></span><span class="slider-pagination-total ${total}"></span>`,
            }}
            navigation={{
              prevEl: '.js-reviews-navigation .js-prev-slide',
              nextEl: '.js-reviews-navigation .js-next-slide',
            }}
            onSlideChange={(sw) => handleSlideChange(sw.realIndex, sw.previousRealIndex)}
            speed={1000}
            loop={reviews.length > 1}
            grabCursor
            className="reviews-section__slider-container"
          >
            {reviews.map((item, idx) => (
              <SwiperSlide key={idx} className="reviews-section__slider-item">
                <Responsive className="reviews-section__slider-pic">
                  {item.picture?.src && (
                    <Image
                      src={item.picture.src}
                      width={item.picture.width}
                      height={item.picture.height}
                      alt={item.name || ''}
                      sizes="(max-width: 1600px) 132px, 10vw"
                      className="reviews-section__slider-image"
                    />
                  )}
                </Responsive>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
        <div className="reviews-section__slider-right reviews-info text-m">
          <div className="reviews-info__top">
            {reviews.map((item, idx) => (
              <div key={idx} className="reviews-info__top-item">
                <div className="reviews-info__name clip-inner">
                  <div ref={nameRefs.current[idx]}>{item.name}</div>
                </div>
                <div className="reviews-info__city clip-inner">
                  <div ref={cityRefs.current[idx]}>{item.city}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="reviews-info__bottom">
            <div className="reviews-info__label">service:</div>
            <div className="reviews-info__service-inner">
              {reviews.map((item, idx) => (
                <div key={idx} className="reviews-info__service clip-inner">
                  <div ref={serviceRefs.current[idx]}>{item.service}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="reviews-section__text-inner">
        <Reveal>
          <div className="reviews-section__text-list text-xxl">
            {reviews.map(
              (item, idx) =>
                item.text && (
                  <div
                    key={idx}
                    ref={textRefs.current[idx]}
                    className={classNames('reviews-section__text', { 'is-active': idx === active })}
                    dangerouslySetInnerHTML={{ __html: tp(item.text) }}
                  />
                )
            )}
          </div>
        </Reveal>
        {reviews.length > 1 && (
          <SliderCtrls className="reviews-section__navigation js-reviews-navigation" />
        )}
      </div>
      <Reveal type="clip">
        <div className="clip-inner reviews-section__total">
          <div className="clip-item">
            <Button
              geometryVariant="arrow"
              icon={<ArrowSmallIcon />}
              count={count}
              className="section-header__all-link"
              onClick={() => openPopup(POPUP_REVIEWS)}
            >
              reviews /
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
