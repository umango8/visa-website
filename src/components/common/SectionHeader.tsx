import React, { type ReactNode, type RefObject, useRef } from 'react';
import { tp } from '@/lib/typograf';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import SectionNumber from './SectionNumber';
import Reveal from '@/components/ui/Reveal';
import { ArrowIcon } from '@/components/icons';
import { useSplitReveal } from '@/hooks/useSplitReveal';

export interface SectionHeaderProps {
  children?: ReactNode;
  allSections?: HTMLElement[];
  sectionRef?: RefObject<HTMLElement | null>;
  title?: string;
  subtitle?: string;
  description?: string;
  count?: number | string;
  linkText?: string;
  slug?: string;
}

export default function SectionHeader({
  children,
  allSections,
  sectionRef,
  title,
  subtitle,
  description,
  count,
  linkText,
  slug,
}: SectionHeaderProps) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  useSplitReveal(titleRef);

  return (
    <div className="section-header">
      <Reveal>
        <SectionNumber
          sectionRef={sectionRef}
          allSections={allSections}
          className="section-header__number"
        />
      </Reveal>
      <div className="section-header__content">
        {title && (
          <div className="section-header__title-inner">
            <h2
              ref={titleRef}
              className="section-header__title text-xxl"
              dangerouslySetInnerHTML={{ __html: tp(`${title}&nbsp;/`) }}
            />
            {subtitle && (
              <Reveal>
                <div className="section-header__subtitle text-xxl">{tp(subtitle)}</div>
              </Reveal>
            )}
          </div>
        )}
        {description && (
          <Reveal>
            <div className="section-header__descr text-l">{tp(description)}</div>
          </Reveal>
        )}
      </div>
      {children && (
        <Reveal>
          <div className="section-header__left">{children}</div>
        </Reveal>
      )}
      {slug && (
        <Reveal type="clip">
          <div className="section-header__right clip-inner">
            <div className="clip-item">
              <Button
                tag={AppLink}
                href={slug}
                geometryVariant="arrow"
                icon={<ArrowIcon />}
                count={count}
                className="section-header__all-link"
              >
                {linkText || 'all'} /
              </Button>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
