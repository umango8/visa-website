import React, { forwardRef, type ElementType, type ReactNode } from 'react';
import classNames from 'classnames';

export interface ButtonProps {
  children?: ReactNode;
  variant?: string;
  tag?: ElementType;
  icon?: ReactNode;
  geometryVariant?: string;
  count?: number | string;
  stringIcon?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  [key: string]: any;
}

const Button = forwardRef<HTMLElement, ButtonProps>((props, ref) => {
  const {
    children,
    variant = 'default',
    tag: Tag = 'button',
    icon,
    geometryVariant = 'default',
    count,
    stringIcon,
    onClick,
    className,
    ...rest
  } = props;

  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      {...rest}
      ref={ref}
      onClick={onClick}
      className={classNames(className, 'btn', `btn-${variant}`, `btn-geometry-${geometryVariant}`)}
    >
      {count ? (
        <div className="btn__left">
          {children && <span className="btn__text text-s">{children}</span>}
          <span className="btn__count h4">{count}</span>
        </div>
      ) : (
        children && <span className="btn__text">{children}</span>
      )}
      {geometryVariant === 'arrow'
        ? icon && (
            <span className="btn__icon-inner">
              <span className="btn__icon" aria-hidden="true">
                {icon}
              </span>
              <span className="btn__icon btn__icon--dbl" aria-hidden="true">
                {icon}
              </span>
            </span>
          )
        : icon && (
            <span className="btn__icon" aria-hidden="true">
              {icon}
            </span>
          )}
      {stringIcon && (
        <span
          className="btn__icon"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: stringIcon }}
        />
      )}
    </Tag>
  );
});

Button.displayName = 'Button';
export default Button;
