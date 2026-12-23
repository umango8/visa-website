import React, { useRef } from 'react';
import classNames from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import SectionNumber from '@/components/common/SectionNumber';
import ReviewCard from '@/components/common/ReviewCard';
import { ArrowSmallIcon } from '@/components/icons';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { POPUP_REVIEWS, usePopups } from '@/state/atoms';
import type { ReviewItem } from '@/types';

export interface ReviewsAboutSectionProps {
  count?: number;
  reviews?: ReviewItem[];
  allSections: HTMLElement[];
}

export default function ReviewsAboutSection({
  count = 0,
  reviews = [],
  allSections,
}: ReviewsAboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);
  const { openPopup } = usePopups();

  return (
    <section
      ref={sectionRef}
      className="info-section reviews-about-section detail-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <div className="info-section__title info-section__title--row">
        <h2 ref={titleRef} className="h4">
          Clients
          <br />
          about our work
        </h2>
        {count > 10 && (
          <Reveal type="clip">
            <div className="info-section__link clip-inner">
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
        )}
      </div>
      <div className="info-section__full-content about-reviews cursor-slider js-cursor-slider">
        <Reveal type="custom">
          <Swiper
            slidesPerView="auto"
            spaceBetween={10}
            speed={1000}
            loop={reviews.length > 1}
            initialSlide={1}
            breakpoints={{
              768: { initialSlide: 0 },
            }}
            lazyPreloadPrevNext={2}
            className="about-reviews__slider"
          >
            {reviews.map((item, idx) => (
              <SwiperSlide
                key={idx}
                className={classNames('about-reviews__slider-item', {
                  'about-reviews__slider-item--text': item.text,
                })}
              >
                <ReviewCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
