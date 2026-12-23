import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Responsive from '@/components/ui/Responsive';
import Magnet from '@/components/ui/Magnet';
import Reveal from '@/components/ui/Reveal';
import { MailIcon } from '@/components/icons';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { tp } from '@/lib/typograf';
import { POPUP_FEEDBACK, useFormServiceAndCountry, usePopups } from '@/state/atoms';
import type { MountSliderItem } from '@/types';

function formatCountDigits(num: string | number): string {
  let s = String(parseInt(String(num), 10));
  while (s.length < 4) s = '0' + s;
  s = s.replace(/(\d)(?=(\d{3})+$)/g, '$1 ');
  return s
    .split('')
    .map((ch, idx) => `<span style="transition-delay: ${0.05 * idx}s">${ch}</span>`)
    .join('');
}

export interface CountsSectionProps {
  title?: string;
  description?: string;
  counts?: MountSliderItem[];
}

export default function CountsSection({ title, description, counts = [] }: CountsSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useSplitReveal(titleRef);

  const [active, setActive] = useState(0);
  const prev = active - 1 >= 0 ? active - 1 : counts.length - 1;
  const { openPopup } = usePopups();
  const [, setFormState] = useFormServiceAndCountry();

  useEffect(() => {
    if (!counts.length) return;
    if (sectionRef.current) sectionRef.current.style.setProperty('--duration', '3s');
    const timer = setInterval(() => {
      setActive((curr) => (counts[curr + 1] ? curr + 1 : 0));
    }, 3000);
    return () => clearInterval(timer);
  }, [counts]);

  return (
    <section
      ref={sectionRef}
      className="counts-section wrapper js-section js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <Magnet className="counts-section__inner">
        <Reveal type="custom">
          <div className="counts-section__pic-inner">
            <div className="counts-section__pic">
              <Image
                src="/img/mountain-back.webp"
                alt=""
                aria-hidden="true"
                className="counts-section__image"
                fill
                sizes="100vw"
              />
              <Image
                src="/img/mountain-front.webp"
                alt=""
                aria-hidden="true"
                className="counts-section__image counts-section__image--mountain responsive__item js-magnet-image"
                width={2560}
                height={1330}
                sizes="100vw"
              />
            </div>
          </div>
        </Reveal>
        <div className="counts-section__left">
          {title && (
            <h2 className="counts-section__title text-xxl" ref={titleRef}>
              {tp(title)}
            </h2>
          )}
          <Button
            className="counts-section__form"
            geometryVariant="circle"
            icon={<MailIcon />}
            variant="dark"
            aria-label="открыть форму обратной связи"
            onClick={() => {
              setFormState({ serviceId: -1, countryId: -1 });
              openPopup(POPUP_FEEDBACK);
            }}
          />
        </div>
        <div className="counts-section__slider counts-slider">
          <div className="counts-slider__inner">
            <Responsive className="window-decor" />
            <ul className="counts-slider__list list-unstyled">
              {counts.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, y: '20px' }}
                  animate={{ opacity: 1, y: '0px', transition: { duration: 0.5, ease: 'easeInOut' } }}
                  exit={{ opacity: 0, y: '20px' }}
                  className={classNames('counts-slider__item', {
                    'is-active': idx === active,
                    'is-prev': idx === prev,
                  })}
                >
                  <div className="counts-slider__item-name text-m">{tp(item.title)}</div>
                  <div
                    className="counts-slider__item-count h2"
                    dangerouslySetInnerHTML={{ __html: formatCountDigits(item.value) }}
                  />
                </motion.li>
              ))}
            </ul>
            {counts.length > 1 && (
              <div className="counts-slider__pagination">
                {counts.map((_, idx) => (
                  <span
                    key={idx}
                    className={classNames('counts-slider__pagination-item', {
                      'is-active': idx <= active,
                      'is-first': active === 0 && idx === 0,
                    })}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        {description && (
          <Reveal>
            <div className="counts-section__right text-m">{tp(description)}</div>
          </Reveal>
        )}
      </Magnet>
    </section>
  );
}
