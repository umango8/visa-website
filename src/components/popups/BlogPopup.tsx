import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import classNames from 'classnames';
import Popup from './Popup';
import Reveal from '@/components/ui/Reveal';
import Responsive from '@/components/ui/Responsive';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import PostsSlider from '@/components/common/PostsSlider';
import { ArrowIcon, ClockIcon, QuoteIcon } from '@/components/icons';
import { fetchArticleBySlug, fetchArticles } from '@/lib/api';
import { formatBlogDateHtml } from '@/lib/format';
import { tp } from '@/lib/typograf';
import { POPUP_BLOG, useBlogSlug, usePopupCursorOpened, usePopups } from '@/state/atoms';
import type { ArticleConstructorBlock, ArticleSummary, ImageAsset } from '@/types';

function ArticleSlider({ slides = [] }: { slides?: ImageAsset[] }) {
  if (slides.length > 1) {
    return (
      <Swiper
        className="constructor__item constructor__item--images constructor-slider"
        slidesPerView="auto"
        speed={1000}
        spaceBetween={10}
        grabCursor
        centeredSlides
        breakpoints={{
          768: { spaceBetween: 20 },
          1600: { spaceBetween: 30 },
        }}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide
            key={slide.src || idx}
            className={classNames('constructor-slider__item', {
              'constructor-slider__item--first': idx % 4 === 0,
              'constructor-slider__item--second': idx % 4 === 1,
              'constructor-slider__item--third': idx % 4 === 2,
              'constructor-slider__item--fourth': idx % 4 === 3,
            })}
          >
            <Reveal type="custom">
              <div className="constructor-slider__item-pic-inner">
                <Responsive className="constructor-slider__item-pic">
                  <Image
                    src={slide.src}
                    alt={slide.alt || ''}
                    className="constructor-slider__item-image"
                    sizes="(max-width: 767px) 90vw, (max-width: 1024px) 60vw, 34vw"
                    fill
                  />
                </Responsive>
              </div>
            </Reveal>
          </SwiperSlide>
        ))}
      </Swiper>
    );
  }
  return (
    <Reveal>
      <div className="constructor__item constructor__item--images constructor-slider__item--first">
        <Responsive className="constructor__item-pic">
          <Image
            src={slides[0].src}
            alt={slides[0].alt || ''}
            className="constructor__item-image"
            sizes="(max-width: 1024px) 100vw, 50vw"
            fill
          />
        </Responsive>
      </div>
    </Reveal>
  );
}

function ArticleConstructor({
  items = [],
  className,
}: {
  items?: ArticleConstructorBlock[];
  className?: string;
}) {
  return (
    <div className={classNames('constructor', className)}>
      {items.map((item, idx) => {
        switch (item.type) {
          case 'text':
            return (
              <Reveal key={idx}>
                <div className="constructor__item constructor__item--text">
                  <div dangerouslySetInnerHTML={{ __html: tp(item.text) }} />
                </div>
              </Reveal>
            );
          case 'quote':
            return (
              <Reveal key={idx}>
                <div className="constructor__item constructor__item--quote">
                  <div className="quote-inner">
                    <div className="quote-inner__icon">
                      <QuoteIcon />
                    </div>
                    <div
                      className="quote-inner__text h7"
                      dangerouslySetInnerHTML={{ __html: tp(item.text) }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          case 'slider':
            return item.pictures && item.pictures.length > 0 ? (
              <ArticleSlider key={idx} slides={item.pictures} />
            ) : null;
          default:
            return null;
        }
      })}
    </div>
  );
}

export default function BlogPopup() {
  const [slug] = useBlogSlug();
  const { data: article, isFetching } = useQuery({
    queryKey: ['article', slug],
    queryFn: ({ signal }) => fetchArticleBySlug(slug, { signal }),
    enabled: Boolean(slug),
    keepPreviousData: true,
    retry: false,
  });

  const [, setPopupCursorOpened] = usePopupCursorOpened();
  const [related, setRelated] = useState<ArticleSummary[] | undefined>(undefined);
  const router = useRouter();
  const { setOpenedPopups } = usePopups();

  useEffect(() => {
    if (!article) return;
    fetchArticles({
      params: {
        count: 5,
        type: 'article',
        theme: article.theme_id,
        country: article.country_slug,
      },
    }).then((res) => {
      setRelated(res?.items);
    });
  }, [article]);

  useEffect(() => {
    setPopupCursorOpened(Boolean(article && related));
  }, [article, related, setPopupCursorOpened]);

  return (
    <Popup
      name={POPUP_BLOG}
      className="blog-popup"
      onClose={() => {
        const { article: _removed, ...restQuery } = router.query;
        router.replace({ pathname: router.pathname, query: restQuery }, undefined, { shallow: true });
      }}
    >
      {isFetching && <div className="blog-popup__loader loader" />}
      {!isFetching &&
        (article ? (
          <>
            <Reveal>
              <div className="blog-popup__header">
                <div
                  className="blog-popup__date popup-blog-item__date"
                  dangerouslySetInnerHTML={{ __html: formatBlogDateHtml(1000 * article.date) }}
                />
                <div className="blog-popup__tags">
                  {article.country && <span className="tag text-s">{article.country}</span>}
                  {article.theme && <span className="tag text-s">{article.theme}</span>}
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="blog-popup__info">
                <div className="blog-popup__info-left">
                  <div className="blog-popup__info-top text-s">
                    {article.article_type && (
                      <div className="blog-popup__info-type">{article.article_type}</div>
                    )}
                    <div className="blog-popup__info-time">
                      <span className="blog-popup__info-time-icon">
                        <ClockIcon />
                      </span>
                      {article.time} min.
                    </div>
                  </div>
                  <h2 className="blog-popup__info-title h5">{tp(article.name)}</h2>
                </div>
                <AppLink
                  href={`/services/${article.service_type_slug}/${article.service_slug}`}
                  className="blog-popup__info-card"
                  onClick={() => setOpenedPopups([])}
                >
                  <div className="blog-popup__info-card-name text-s">Service</div>
                  <div className="blog-popup__info-card-row">
                    <div className="blog-popup__info-card-title text-m">{tp(article.service)}</div>
                    <Button tag="div" geometryVariant="arrow" icon={<ArrowIcon />} />
                  </div>
                </AppLink>
              </div>
            </Reveal>
            {article.detail_text && (
              <ArticleConstructor items={article.detail_text} className="blog-popup__constructor" />
            )}
            {related && related.length > 0 && (
              <section className="blog-popup__other-articles">
                <PostsSlider posts={related} />
              </section>
            )}
          </>
        ) : (
          <div className="blog-popup__header">Ничего не найдено</div>
        ))}
    </Popup>
  );
}
