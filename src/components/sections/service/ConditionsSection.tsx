import React, { useRef } from 'react';
import SectionNumber from '@/components/common/SectionNumber';
import Reveal from '@/components/ui/Reveal';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { tp } from '@/lib/typograf';

export interface ConditionsSectionProps {
  allSections: HTMLElement[];
  condition: string;
}

export default function ConditionsSection({ allSections, condition }: ConditionsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section
      ref={sectionRef}
      id="conditions"
      className="info-section detail-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title h4">
        Terms
        <br />
        of application
      </h2>
      <Reveal>
        <div
          className="info-section__content"
          dangerouslySetInnerHTML={{ __html: tp(condition) }}
        />
      </Reveal>
    </section>
  );
}
