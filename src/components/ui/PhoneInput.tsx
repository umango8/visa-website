import React, { forwardRef, useEffect, useRef } from 'react';
import IMask, { type InputMask } from 'imask';
import Input, { type InputProps } from './Input';

export type PhoneInputProps = InputProps;

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ value, onChange, onInput, name, ...rest }, forwardedRef) => {
    const innerRef = useRef<HTMLInputElement | null>(null);
    const maskRef = useRef<InputMask<{ mask: string }> | null>(null);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;

      const mask = IMask(el, {
        mask: '{+7} (000) - 000 - 00 - 00',
        prepare: (appended, masked) => {
          if (masked._value.length === 0 && appended === '8') return '+7';
          if (masked._value.length === 0 && appended.startsWith('8')) return '+7' + appended.slice(1);
          return appended;
        },
      });
      maskRef.current = mask;

      const emitChange = () => {
        const synthetic = {
          target: {
            name: name ?? '',
            value: mask.value,
          },
          currentTarget: el,
        } as React.ChangeEvent<HTMLInputElement>;
        onChange?.(synthetic);
        onInput?.(synthetic as unknown as React.FormEvent<HTMLInputElement>);
      };
      mask.on('accept', emitChange);

      if (typeof value === 'string') {
        mask.value = value;
      }

      return () => {
        mask.destroy();
        maskRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (maskRef.current && typeof value === 'string' && maskRef.current.value !== value) {
        maskRef.current.value = value;
      }
    }, [value]);

    const setRefs = (el: HTMLInputElement | null) => {
      innerRef.current = el;
      if (typeof forwardedRef === 'function') forwardedRef(el);
      else if (forwardedRef) forwardedRef.current = el;
    };

    return (
      <Input
        {...rest}
        name={name}
        ref={setRefs}
        value={value ?? ''}
        onChange={onChange}
        onInput={onInput}
      />
    );
  }
);

PhoneInput.displayName = 'PhoneInput';
export default PhoneInput;
