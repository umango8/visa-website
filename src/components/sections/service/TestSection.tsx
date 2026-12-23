import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useWillChange } from 'framer-motion';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { useParallax } from '@/hooks/useMotionHelpers';
import { tp } from '@/lib/typograf';
import { POPUP_TEST, usePopups } from '@/state/atoms';
import type { ImageAsset } from '@/types';

export interface TestSectionProps {
  title: string;
  description?: string;
  image: ImageAsset;
}

export default function TestSection({ title, description, image }: TestSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);
  const { openPopup } = usePopups();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const y = useParallax(scrollYProgress, 60);
  const willChange = useWillChange();

  return (
    <section
      ref={sectionRef}
      className="test-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <div className="test-section__content">
        <Reveal>
          <div className="test-section__subtitle text-m">Тест</div>
        </Reveal>
        <h2 ref={titleRef} className="test-section__title h4">
          {tp(title)}
        </h2>
        {description && (
          <Reveal>
            <div className="test-section__descr">{tp(description)}</div>
          </Reveal>
        )}
      </div>
      <div className="test-section__mask-block">
        <div className="test-section__mask-texts">
          <div className="test-section__mask-text test-section__mask-text--left">Узнай</div>
          <div className="test-section__mask-text test-section__mask-text--center">свои шансы</div>
          <div className="test-section__mask-text test-section__mask-text--right">
            <Button aria-label="пройти тест" onClick={() => openPopup(POPUP_TEST)}>
              Узнать
            </Button>
          </div>
        </div>
        <div className="visually-hidden">
          <svg>
            <defs>
              <clipPath
                id="test-clip-path"
                clipPathUnits="objectBoundingBox"
                transform="scale(0.0010718113612004287, 0.002512562814070352)"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M120 0C53.7258 0 0 53.7258 0 120V278C0 344.274 53.7258 398 120 398H173C239.274 398 293 344.274 293 278V120C293 53.7258 239.274 0 173 0H120ZM320 120C320 53.7258 373.726 0 440 0H493C559.274 0 613 53.7258 613 120V278C613 344.274 559.274 398 493 398H440C373.726 398 320 344.274 320 278V120ZM640 120C640 53.7258 693.726 0 760 0H813C879.274 0 933 53.7258 933 120V278C933 344.274 879.274 398 813 398H760C693.726 398 640 344.274 640 278V120Z"
                  fill="#D9D9D9"
                />
              </clipPath>
            </defs>
          </svg>
          <svg>
            <defs>
              <clipPath
                id="test-clip-path-mobile"
                clipPathUnits="objectBoundingBox"
                transform="scale(0.004347826086956522, 0.00102880658436214)"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 100C0 44.7715 44.7715 0 100 0H130.001C185.23 0 230.001 44.7715 230.001 100V208C230.001 263.228 185.23 308 130.001 308H99.9999C44.7714 308 0 263.228 0 208V100ZM0 431.96C0 376.732 44.7715 331.96 100 331.96H130.001C185.23 331.96 230.001 376.732 230.001 431.96V539.96C230.001 595.189 185.23 639.96 130.001 639.96H99.9999C44.7714 639.96 0 595.189 0 539.96V431.96ZM100 663.92C44.7715 663.92 0 708.692 0 763.92V871.92C0 927.149 44.7714 971.92 99.9999 971.92H130.001C185.23 971.92 230.001 927.149 230.001 871.92V763.92C230.001 708.692 185.23 663.92 130.001 663.92H100Z"
                  fill="#D9D9D9"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="test-section__pic-inner responsive">
          <motion.div className="test-section__pic" style={{ y, willChange }}>
            <Image
              src={image.src}
              alt={image.alt ?? title}
              width={1920}
              height={1000}
              className="test-section__image responsive__item"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
