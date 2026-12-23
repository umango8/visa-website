import React, { forwardRef, type InputHTMLAttributes } from 'react';
import classNames from 'classnames';

export interface TabProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  count?: number | string;
}

const Tab = forwardRef<HTMLInputElement, TabProps>(
  ({ id, label, count, onChange, onClick, className, type = 'checkbox', checked, value, ...rest }, ref) => {
    return (
      <label htmlFor={id} className={classNames('tab-input', className)}>
        <input
          {...rest}
          ref={ref}
          id={id}
          value={value}
          className="tab-input__input visually-hidden"
          onChange={onChange}
          onClick={onClick}
          type={type}
          checked={type === 'radio' ? checked : undefined}
        />
        {label && (
          <span className="tab-block__label text-s">
            {label}
            {count !== undefined && count !== null && count !== '' && (
              <span className="tab-block__label-count text-xs">{count}</span>
            )}
          </span>
        )}
      </label>
    );
  }
);

Tab.displayName = 'Tab';
export default Tab;
