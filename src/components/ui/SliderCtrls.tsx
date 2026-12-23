import React, { type HTMLAttributes } from 'react';
import classNames from 'classnames';
import Button from './Button';
import { ArrowSmallIcon } from '@/components/icons';

export default function SliderCtrls({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={classNames('slider-ctrls text-s', className)} {...rest}>
      <Button
        className="slider-btn slider-btn--prev js-prev-slide"
        geometryVariant="arrow"
        aria-label="go to next"
        icon={<ArrowSmallIcon />}
      />
      <Button
        className="slider-btn slider-btn--next js-next-slide"
        geometryVariant="arrow"
        aria-label="go to prev"
        icon={<ArrowSmallIcon />}
      />
    </div>
  );
}
