import React, { useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useWillChange } from 'framer-motion';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Responsive from '@/components/ui/Responsive';
import Reveal from '@/components/ui/Reveal';
import { useParallax } from '@/hooks/useMotionHelpers';
import { tp } from '@/lib/typograf';
import { POPUP_BLOG, useBlogSlug, usePopups } from '@/state/atoms';
import type { ArticleSummary, ImageAsset } from '@/types';

export interface ExperienceSectionProps {
  title?: string;
  article?: ArticleSummary | null;
  image: ImageAsset;
}

export default function ExperienceSection({ title, article, image }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 150);
  const willChange = useWillChange();
  const [, setBlogSlug] = useBlogSlug();
  const { openPopup } = usePopups();

  return (
    <section
      ref={sectionRef}
      className="counts-section counts-section--full wrapper section-light js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <Reveal type="custom">
        <div className="counts-section__pic-inner counts-section__pic-inner-position">
          <AnimatePresence mode="wait">
            <motion.div
              className="citizenship-section__image-inner"
              style={{ y, willChange }}
            >
              <div className="counts-section__pic">
                <Image
                  src={image.src}
                  alt={image.alt ?? ''}
                  aria-hidden="true"
                  className="counts-section__image"
                  fill
                  sizes="100vw"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
      <div className="counts-section__slider counts-section__slider--full counts-slider">
        <div className="counts-slider__inner">
          <Responsive className="window-decor" />
          <div className="counts-section__decor-text h7">{tp(title)}</div>
        </div>
      </div>
      {article && article.name !== '' && (
        <div className="form-section__card form-section__card--about">
          <div className="form-section__card-name text-s">Blog</div>
          <div className="form-section__card-bottom">
            <div className="form-section__card-text">{tp(article.name)}</div>
            <div className="form-section__card-btn">
              <Button
                href={`/blog?article=${article.slug}`}
                onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  openPopup(POPUP_BLOG);
                  setBlogSlug(article.slug);
                }}
                tag={AppLink}
              >
                Go to page
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
