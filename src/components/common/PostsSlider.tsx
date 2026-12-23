import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { tp } from '@/lib/typograf';
import { formatBlogDateHtml } from '@/lib/format';
import Reveal from '@/components/ui/Reveal';
import Responsive from '@/components/ui/Responsive';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/icons';
import { POPUP_BLOG, useBlogSlug, usePopups } from '@/state/atoms';
import type { ArticleSummary } from '@/types';

export default function PostsSlider({ posts = [] }: { posts?: ArticleSummary[] }) {
  const { openPopup } = usePopups();
  const [, setBlogSlug] = useBlogSlug();

  const handleOpen = (e: React.MouseEvent, post: ArticleSummary) => {
    e.preventDefault();
    openPopup(POPUP_BLOG);
    setBlogSlug(post.slug);
  };

  return (
    <div className="posts-slider">
      <Swiper
        className="posts-slider__swiper cursor-slider js-cursor-slider"
        slidesPerView={1}
        speed={1000}
        loop={posts.length > 1}
      >
        {posts.map((post, idx) => (
          <SwiperSlide key={idx} className="posts-slider__slide">
            {post.theme && (
              <Button
                tag={AppLink}
                href={`/blog?theme=${post.theme}`}
                geometryVariant="arrow"
                icon={<ArrowIcon />}
                className="posts-slider-item__all-link js-cursor-native"
              >
                Related articles
              </Button>
            )}
            <Reveal type="custom">
              <AppLink
                href={`/blog?article=${post.slug}`}
                className="posts-slider-item"
                onClick={(e) => handleOpen(e, post)}
              >
                <div className="posts-slider-item__pic-inner">
                  {post.picture?.src && (
                    <Responsive className="posts-slider-item__pic">
                      <Image
                        src={post.picture.src}
                        width={post.picture.width || 400}
                        height={post.picture.height || 300}
                        alt={post.name}
                        className="posts-slider-item__image"
                        sizes="(max-width: 767px) 100vw, 80vw"
                      />
                    </Responsive>
                  )}
                </div>
                <div className="posts-slider-item__right">
                  <div className="posts-slider-item__header">
                    <div
                      className="posts-slider-item__date"
                      dangerouslySetInnerHTML={{ __html: formatBlogDateHtml(1000 * post.date) }}
                    />
                    {post.type && <div className="posts-slider-item__type text-s">{post.type}</div>}
                    <div className="posts-slider-item__tags">
                      {post.country && <span className="tag text-s">{post.country}</span>}
                      {post.theme && <span className="tag text-s">{post.theme}</span>}
                    </div>
                  </div>
                  <div className="posts-slider-item__bottom">
                    {post.name && (
                      <div className="popup-blog-item__name text-xxl">{tp(post.name)}</div>
                    )}
                  </div>
                </div>
              </AppLink>
            </Reveal>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
