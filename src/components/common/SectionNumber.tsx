import React, { forwardRef, type HTMLAttributes, type RefObject, useState } from 'react';
import classNames from 'classnames';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { padZero } from '@/lib/format';

export interface SectionNumberProps extends HTMLAttributes<HTMLDivElement> {
  allSections?: HTMLElement[];
  sectionRef?: RefObject<HTMLElement | null>;
}

const SectionNumber = forwardRef<HTMLDivElement, SectionNumberProps>(
  ({ allSections = [], sectionRef, className, ...rest }, ref) => {
    const [index, setIndex] = useState<number | undefined>();

    useIsomorphicLayoutEffect(() => {
      if (sectionRef?.current && allSections) {
        const idx = Array.from(allSections).indexOf(sectionRef.current);
        if (idx >= 0) setIndex(idx + 1);
      }
    }, [allSections, sectionRef]);

    return (
      <div {...rest} ref={ref} className={classNames('section-number text-s', className)}>
        {index && <span className="section-number__current">{padZero(index)} — </span>}
        {padZero(allSections.length)}
      </div>
    );
  }
);

SectionNumber.displayName = 'SectionNumber';
export default SectionNumber;
