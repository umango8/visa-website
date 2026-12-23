import React from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import { tp } from '@/lib/typograf';
import { formatBlogDateHtml } from '@/lib/format';
import Responsive from '@/components/ui/Responsive';
import Reveal from '@/components/ui/Reveal';
import AppLink from '@/components/ui/AppLink';
import Button from '@/components/ui/Button';
import { ArrowIcon } from '@/components/icons';
import { POPUP_BLOG, useBlogSlug, usePopups } from '@/state/atoms';
import type { ArticleSummary } from '@/types';

export interface BlogCardProps {
  item: ArticleSummary;
  textSize?: string;
  showArrow?: boolean;
}

export default function BlogCard({ item, textSize, showArrow }: BlogCardProps) {
  const { openPopup } = usePopups();
  const [, setBlogSlug] = useBlogSlug();

  return (
    <Reveal type="custom">
      <AppLink
        href={`/blog?article=${item.slug}`}
        className="popup-blog-item"
        onClick={(e) => {
          e.preventDefault();
          openPopup(POPUP_BLOG);
          setBlogSlug(item.slug);
        }}
      >
        <span className="popup-blog-item__header">
          <span
            className="popup-blog-item__date"
            dangerouslySetInnerHTML={{ __html: formatBlogDateHtml(1000 * item.date) }}
          />
          <span className="popup-blog-item__tags">
            {item.country && <span className="tag text-s">{item.country}</span>}
            {item.theme && <span className="tag text-s">{item.theme}</span>}
          </span>
        </span>
        {item.picture?.src && (
          <span className="popup-blog-item__pic-inner">
            <Responsive className="popup-blog-item__pic">
              <Image
                src={item.picture.src}
                width={item.picture.width || 400}
                height={item.picture.height || 300}
                alt={item.name}
                className="popup-blog-item__image"
                sizes="(max-width: 1024px) 80vw, 60vw"
              />
            </Responsive>
          </span>
        )}
        <span className="popup-blog-item__bottom">
          {item.type && <span className="popup-blog-item__type text-s">{item.type}</span>}
          {item.name && (
            <span className={classNames('popup-blog-item__name', textSize || 'text-m')}>
              {tp(item.name)}
            </span>
          )}
          {showArrow && (
            <span className="popup-blog-item__bottom-btn-inner">
              <Button
                tag="span"
                geometryVariant="arrow"
                icon={<ArrowIcon />}
                className="popup-blog-item__bottom-btn"
              />
            </span>
          )}
        </span>
      </AppLink>
    </Reveal>
  );
}
