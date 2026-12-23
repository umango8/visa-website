import React, { Children, cloneElement, isValidElement, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import classNames from 'classnames';

export interface ResponsiveProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export default function Responsive({ children, className, ...rest }: ResponsiveProps) {
  return (
    <div {...rest} className={classNames(className, 'responsive')}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<{ className?: string }>;
        return cloneElement(el, {
          className: classNames(el.props.className, 'responsive__item'),
        });
      })}
    </div>
  );
}
