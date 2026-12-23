import React, { useRef } from 'react';
import SectionNumber from '@/components/common/SectionNumber';
import Reveal from '@/components/ui/Reveal';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { padZero } from '@/lib/format';
import { tp } from '@/lib/typograf';
import type { DocumentItem } from '@/types';

export interface DocumentsSectionProps {
  allSections: HTMLElement[];
  list?: DocumentItem[];
}

export default function DocumentsSection({ allSections, list = [] }: DocumentsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section
      ref={sectionRef}
      id="documents"
      className="info-section detail-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title h4">
        Required
        <br />
        documents
      </h2>
      <div className="info-section__content">
        <ol className="info-section__list list-unstyled">
          {list.map((item, idx) => (
            <Reveal key={idx}>
              <li className="info-section__list-item">
                <span className="info-section__document-count text-s">{padZero(idx + 1)} /</span>
                <div className="info-section__document-name">{tp(item.name)}</div>
                {item.description && (
                  <div className="info-section__document-descr text-m">{tp(item.description)}</div>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
