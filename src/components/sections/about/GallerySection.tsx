import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useWillChange } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import { useParallax } from '@/hooks/useMotionHelpers';
import { tp } from '@/lib/typograf';
import type { GalleryGroup, GalleryNumber } from '@/types';

export interface GallerySectionProps {
  gallery?: GalleryGroup[];
  text?: string;
  numbers?: GalleryNumber[];
}

export default function GallerySection({
  gallery = [],
  text,
  numbers = [],
}: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useParallax(scrollYProgress, 70);
  const willChange = useWillChange();

  return (
    <section
      ref={sectionRef}
      className="gallery-section section-gray detail-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <div className="gallery-section__counts">
        {numbers &&
          numbers.length > 0 &&
          numbers.map((item, idx) => (
            <Reveal key={idx} type="clip">
              <div className="gallery-section__count-item">
                <div className="gallery-section__count-label text-m">{tp(item.title)}</div>
                <div className="gallery-section__count-value clip-inner h2">
                  <div className="clip-item">{tp(item.value)}</div>
                </div>
              </div>
            </Reveal>
          ))}
      </div>
      <Reveal>
        <div className="gallery-section__text">{tp(text)}</div>
      </Reveal>
      {gallery.map((group, gIdx) => (
        <Reveal key={gIdx} type="custom">
          <div className="gallery-section__item">
            <div className="gallery-section__images">
              {group.images.map((img, iIdx) => (
                <div key={`${gIdx}${iIdx}`} className="gallery-section__pic-inner">
                  {iIdx === 1 ? (
                    <motion.div className="gallery-section__pic responsive" style={{ y, willChange }}>
                      <Image
                        src={img.src}
                        alt={img.alt ?? group.name ?? ''}
                        fill
                        sizes="(max-width: 1024px) 70vw, 50vw"
                        className="gallery-section__image responsive__item"
                      />
                    </motion.div>
                  ) : (
                    <div className="gallery-section__pic responsive">
                      <motion.div
                        className="gallery-section__pic-anim responsive__item"
                        style={{ y, willChange }}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt ?? group.name ?? ''}
                          fill
                          sizes="(max-width: 1024px) 80vw, 60vw"
                          className="gallery-section__image responsive__item"
                        />
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
