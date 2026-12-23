import { type RefObject, useEffect } from 'react';

interface ClickOutsideOptions {
  mouseEvent?: 'mousedown' | 'mouseup' | 'click';
  ignoredSelector?: string;
}

export function useOnClickOutside(
  ref: RefObject<HTMLElement | null>,
  handler: (event: MouseEvent) => void,
  options: ClickOutsideOptions = {}
): void {
  const mouseEvent = options.mouseEvent || 'mousedown';
  const ignoredSelector = options.ignoredSelector;

  useEffect(() => {
    const listener = (event: MouseEvent) => {
      const el = ref.current;
      const target = event.target as HTMLElement | null;
      const ignored = ignoredSelector && target?.closest?.(ignoredSelector);
      if (!el || ignored || (target && el.contains(target))) return;
      handler(event);
    };
    document.addEventListener(mouseEvent, listener);
    return () => document.removeEventListener(mouseEvent, listener);
  }, [handler, ref, mouseEvent, ignoredSelector]);
}
