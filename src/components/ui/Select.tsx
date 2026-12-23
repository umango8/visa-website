import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import {
  autoUpdate,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  type Placement,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useListNavigation,
  useRole,
  useTypeahead,
} from '@floating-ui/react';
import { ArrowSelectIcon, ChevronDownIcon } from '@/components/icons';
import type { NamedItem } from '@/types';

export interface SelectProps {
  label?: string;
  items?: NamedItem[];
  variant?: 'default' | 'filter';
  variantSize?: 'default' | 'lg';
  theme?: 'default' | 'light';
  installedIndex?: number;
  placement?: Placement;
  onChangeHandler?: (event: unknown, item: NamedItem) => void;
  portalNode?: HTMLElement;
  className?: string;
  name?: string;
}

export default function Select({
  label,
  items = [],
  variant = 'default',
  variantSize = 'default',
  theme = 'default',
  installedIndex = -1,
  placement,
  onChangeHandler,
  portalNode,
  className,
  name,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(installedIndex);

  useEffect(() => {
    setSelectedIndex(installedIndex);
  }, [installedIndex]);

  useEffect(() => {
    if (items.length > 0 && selectedIndex + 1 > items.length) {
      setSelectedIndex(0);
      onChangeHandler?.({}, items[0]);
    }
  }, [items, selectedIndex, onChangeHandler]);

  const { refs, floatingStyles, context } = useFloating({
    placement: placement ?? 'bottom-start',
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(variant === 'default' ? 10 : 0),
      size({
        apply({ rects, elements, availableHeight }) {
          Object.assign(elements.floating.style, {
            maxHeight: `${availableHeight}px`,
            minWidth: `${rects.reference.width}px`,
          });
        },
        padding: variantSize === 'lg' ? 20 : 10,
      }),
    ],
  });

  const listRef = useRef<Array<HTMLElement | null>>([]);
  const listContentRef = useRef<Array<string | null>>(items.map((item) => item.name));
  const isTypingRef = useRef(false);

  useEffect(() => {
    listContentRef.current = items.map((item) => item.name);
  }, [items]);

  const dismiss = useDismiss(context, { outsidePressEvent: 'mousedown' });
  const click = useClick(context);
  const role = useRole(context, { role: 'listbox' });
  const listNav = useListNavigation(context, {
    listRef,
    activeIndex,
    selectedIndex,
    loop: true,
  });
  const typeahead = useTypeahead(context, {
    listRef: listContentRef,
    activeIndex,
    selectedIndex,
    onMatch: open ? setActiveIndex : setSelectedIndex,
    onTypingChange(isTyping) {
      isTypingRef.current = isTyping;
    },
  });

  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    click,
    role,
    listNav,
    typeahead,
    dismiss,
  ]);

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    setOpen(false);
  };

  const selectedLabel = selectedIndex > -1 ? items[selectedIndex]?.name ?? items[0]?.name : undefined;

  return (
    <div className={classNames('select', className)}>
      <button
        type="button"
        name={name}
        className={classNames('input-block input-block-select text-s', {
          'not-empty': selectedIndex > -1,
          'is-open': open,
          'input-block-select--filter': variant === 'filter',
          'input-block-select--lg': variantSize === 'lg',
          'input-block-select--light': theme === 'light',
        })}
        ref={refs.setReference}
        {...getReferenceProps()}
      >
        {variant === 'default' ? (
          <>
            <span className="input-block__input text-s">
              {selectedLabel && <span className="input-block-select__text">{selectedLabel}</span>}
              <span className="input-block-select__arrow">
                <ChevronDownIcon />
              </span>
            </span>
            <span className="input-block__label text-s">{label}</span>
          </>
        ) : (
          <>
            <span className="input-block-select__text">{selectedLabel ?? label}</span>
            <span className="input-block-select__arrow">
              <ChevronDownIcon />
            </span>
          </>
        )}
      </button>

      {items.length > 0 && (
        <FloatingPortal root={portalNode}>
          <FloatingFocusManager context={context} modal={false}>
            <div
              ref={refs.setFloating}
              style={{ ...floatingStyles }}
              className={classNames('select-dropdown-inner', { 'is-open': open })}
              {...getFloatingProps()}
            >
              <div
                data-lenis-prevent
                className={classNames('select-dropdown', {
                  'select-dropdown--filter': variant === 'filter',
                  'select-dropdown--right': placement === 'bottom-end',
                  'select-dropdown--lg': variantSize === 'lg',
                })}
              >
                {variant === 'filter' && (
                  <button
                    type="button"
                    className="select-dropdown__header text-s"
                    onClick={() => setOpen(false)}
                  >
                    <span className="input-block-select__text">{selectedLabel ?? label}</span>
                    <span className="input-block-select__arrow">
                      <ChevronDownIcon />
                    </span>
                  </button>
                )}
                {items.map((item, i) => (
                  <div
                    key={i}
                    ref={(node) => {
                      listRef.current[i] = node;
                    }}
                    role="option"
                    tabIndex={i === activeIndex ? 0 : -1}
                    aria-selected={i === selectedIndex && i === activeIndex}
                    className={classNames('select-dropdown__item', {
                      'is-active': i === selectedIndex,
                    })}
                    {...getItemProps({
                      onClick(e) {
                        handleSelect(i);
                        onChangeHandler?.(e, items[i]);
                      },
                      onKeyDown(e) {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSelect(i);
                        }
                        if (e.key === ' ' && !isTypingRef.current) {
                          e.preventDefault();
                          handleSelect(i);
                        }
                      },
                    })}
                  >
                    <span className="select-dropdown__item-icon">
                      <ArrowSelectIcon />
                    </span>
                    <span className="select-dropdown__item-text text-s">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </div>
  );
}
