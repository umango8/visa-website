import React, {
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import classNames from 'classnames';
import Button from '@/components/ui/Button';
import { CloseIcon } from '@/components/icons';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { useOpenedPopups, usePopups } from '@/state/atoms';

export interface PopupProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  children: ReactNode;
  onClose?: () => void;
  onClickOutsideIgnoredSelector?: string;
  propagateClicks?: boolean;
  disableAutoClose?: boolean;
  contentRef?: RefObject<HTMLDivElement | null>;
}

export default function Popup({
  name,
  children,
  onClose,
  onClickOutsideIgnoredSelector,
  propagateClicks,
  disableAutoClose,
  contentRef,
  className,
  ...rest
}: PopupProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const openedPopups = useOpenedPopups();
  const { closePopup } = usePopups();

  const handleClose = useCallback(() => {
    closePopup(name);
    onClose?.();
  }, [name, onClose, closePopup]);

  const handleOutside = useCallback(() => {
    if (!disableAutoClose) handleClose();
  }, [disableAutoClose, handleClose]);

  useOnClickOutside(innerRef, handleOutside, {
    ignoredSelector: onClickOutsideIgnoredSelector,
  });

  useImperativeHandle(contentRef, () => innerRef.current as HTMLDivElement);

  useEffect(() => {
    if (disableAutoClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose, disableAutoClose]);

  return (
    <div
      {...rest}
      className={classNames(
        'popup js-popup',
        {
          'is-open': openedPopups.includes(name),
          'is-propagating-clicks': propagateClicks,
        },
        className
      )}
    >
      <div className="popup__overlay" />
      <div ref={innerRef} className="popup__inner" data-lenis-prevent>
        <div className="popup__bg" />
        <div className="popup__content">
          <Button
            className="popup__close"
            variant="light"
            icon={<CloseIcon />}
            onClick={handleClose}
            aria-label="close popup"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
