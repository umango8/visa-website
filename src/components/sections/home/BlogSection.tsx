import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import SectionHeader from '@/components/common/SectionHeader';
import BlogCard from '@/components/common/BlogCard';
import SliderCtrls from '@/components/ui/SliderCtrls';
import type { ArticleSummary } from '@/types';

export interface BlogSectionProps {
  allSections: HTMLElement[];
  title?: string;
  subtitle?: string;
  description?: string;
  count?: number;
  posts?: ArticleSummary[];
}

export default function BlogSection({
  allSections,
  title,
  subtitle,
  description,
  count,
  posts = [],
}: BlogSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="blog-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionHeader
        sectionRef={sectionRef}
        allSections={allSections}
        title={title}
        subtitle={subtitle}
        description={description}
        count={count}
        slug="/blog"
      />
      <Swiper
        className="blog-section__slider cursor-slider js-cursor-slider"
        modules={[Navigation, Pagination, EffectFade]}
        slidesPerView={1}
        pagination={{
          type: 'fraction',
          el: '.js-blog-pagination',
          formatFractionCurrent: (n) => ('0' + n).slice(-2),
          formatFractionTotal: (n) => ('0' + n).slice(-2),
          renderFraction: (curr, total) =>
            `<span class="${curr}"></span><span class="slider-pagination-total ${total}"></span>`,
        }}
        navigation={{
          prevEl: '.js-blog-navigation .js-prev-slide',
          nextEl: '.js-blog-navigation .js-next-slide',
        }}
        speed={1000}
        loop={posts.length > 1}
        breakpoints={{
          577: { slidesPerView: 1.55 },
          957: { slidesPerView: 3 },
        }}
      >
        {posts.map((post, idx) => (
          <SwiperSlide key={idx} className="blog-section__slide">
            <BlogCard item={post} textSize="text-xxl" />
          </SwiperSlide>
        ))}
      </Swiper>
      {posts.length > 1 && (
        <div className="blog-section__bottom">
          <div className="blog-section__pagination slider-pagination text-s js-blog-pagination" />
          <SliderCtrls className="blog-section__navigation js-blog-navigation" />
        </div>
      )}
    </section>
  );
}
