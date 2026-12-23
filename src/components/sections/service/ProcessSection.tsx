import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useWillChange } from 'framer-motion';
import SectionNumber from '@/components/common/SectionNumber';
import { ClockIcon } from '@/components/icons';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { useParallax } from '@/hooks/useMotionHelpers';
import { padZero } from '@/lib/format';
import { tp } from '@/lib/typograf';
import type { ImageAsset, ProcessItem } from '@/types';

export interface ProcessSectionProps {
  allSections: HTMLElement[];
  cards?: ProcessItem[];
  image?: ImageAsset | null;
}

export default function ProcessSection({
  allSections,
  cards = [],
  image,
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  const { scrollYProgress } = useScroll({
    target: sliderRef,
    offset: ['start start', 'end end'],
  });
  const y = useParallax(scrollYProgress, -40);
  const willChange = useWillChange();

  return (
    <section
      ref={sectionRef}
      id="process"
      className="info-section process-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title h4">
        Application
        <br />
        process
      </h2>
      <div ref={sliderRef} className="process-section__slider">
        <div className="process-section__pic-block">
          <div className="process-section__pic-inner">
            {image?.src && (
              <motion.div className="process-section__pic" style={{ y, willChange }}>
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt ?? 'Процесс оформления'}
                  sizes="100vw"
                  className="responsive__item"
                />
              </motion.div>
            )}
          </div>
        </div>
        <div className="process-section__cards">
          {cards.map((card, idx) => (
            <div key={idx} className="process-section__card">
              <div className="process-section__card-header">
                <div className="process-section__card-count text-s">{padZero(idx + 1)} /</div>
                <div className="process-section__card-term">
                  <div className="process-section__card-icon">
                    <ClockIcon />
                  </div>
                  <div className="process-section__card-term-text">{tp(card.time)}</div>
                </div>
              </div>
              <div className="process-section__card-text text-xl">{tp(card.description)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
