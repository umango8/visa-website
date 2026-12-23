import React, { forwardRef, type InputHTMLAttributes, useState } from 'react';
import classNames from 'classnames';
import { CheckIcon } from '@/components/icons';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value'> {
  label?: string;
  valid?: boolean;
  isFilled?: boolean;
  value?: string | number;
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const { id, label, valid = true, isFilled, required, className, onChange, onBlur, value, ...rest } = props;
  const [filled, setFilled] = useState(isFilled ?? false);

  if (rest.type === 'checkbox') {
    return (
      <label htmlFor={id} className={classNames('checkbox', className)}>
        <input
          {...rest}
          type="checkbox"
          ref={ref}
          id={id}
          value={value}
          onChange={onChange}
          className={classNames('checkbox__input', { 'is-error': !valid })}
        />
        <span className="checkbox__icon">
          <CheckIcon />
        </span>
        {label && <span className="checkbox__label text-s">{label}</span>}
      </label>
    );
  }

  return (
    <label htmlFor={id} className={classNames('input-block', className)}>
      <input
        {...rest}
        ref={ref}
        id={id}
        value={value}
        onChange={(e) => onChange?.(e)}
        onBlur={(e) => {
          setFilled(e.target.value.length > 0);
          onBlur?.(e);
        }}
        className={classNames('input-block__input text-s', {
          'is-error': !valid,
          'not-empty': isFilled !== undefined ? isFilled : filled,
          'is-req': required,
        })}
      />
      {label && <span className="input-block__label text-s">{label}</span>}
    </label>
  );
});

Input.displayName = 'Input';
export default Input;
