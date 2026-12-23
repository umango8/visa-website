import { createRef, type MutableRefObject, type RefObject, useRef } from 'react';

export function useRefsArray<T extends HTMLElement = HTMLDivElement>(
  items: readonly unknown[] = []
): MutableRefObject<RefObject<T>[]> {
  const refs = useRef<RefObject<T>[]>([]);
  refs.current = items.map((_, i) => refs.current[i] ?? createRef<T>());
  return refs;
}

export function useNestedRefsArray<T extends HTMLElement = HTMLDivElement>(
  items: readonly (readonly unknown[])[] = []
): MutableRefObject<RefObject<T>[][]> {
  const refs = useRef<RefObject<T>[][]>([]);
  refs.current = items.map((sub) => sub.map(() => createRef<T>()));
  return refs;
}
