import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { useAnimationFrame } from 'framer-motion';
import { CursorSliderIcon } from '@/components/icons';
import { viewport } from '@/lib/viewport';
import { useCursorType, usePopupCursorOpened } from '@/state/atoms';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: viewport.width / 2, y: viewport.height / 2 });
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useCursorType();
  const [holding, setHolding] = useState(false);
  const [popupCursorOpened] = usePopupCursorOpened();
  const router = useRouter();

  useEffect(() => {
    const reset = () => setCursorType('default');
    router.events.on('routeChangeComplete', reset);
    return () => router.events.off('routeChangeComplete', reset);
  }, [router.events, setCursorType]);

  useEffect(() => {
    let sliders: Element[] = [];
    let natives: Element[] = [];

    function onEnter() {
      setVisible(true);
      natives.forEach((el) => {
        el.addEventListener('pointerenter', onLeave);
        el.addEventListener('pointerleave', onEnter);
      });
    }
    function onLeave() {
      setVisible(false);
    }
    function onMove(e: Event) {
      const pe = e as PointerEvent;
      posRef.current.x = pe.clientX;
      posRef.current.y = pe.clientY;
    }
    const onDown = () => setHolding(true);
    const onUp = () => setHolding(false);

    function bind() {
      sliders = Array.from(document.querySelectorAll('.js-cursor-slider'));
      natives = Array.from(document.querySelectorAll('.js-cursor-native'));
      sliders.forEach((el) => {
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerenter', onEnter);
        el.addEventListener('pointerleave', onLeave);
        el.addEventListener('pointerdown', onDown);
        el.addEventListener('pointerup', onUp);
      });
    }

    bind();
    document.addEventListener('new-page-ready', bind);
    return () => {
      document.removeEventListener('new-page-ready', bind);
      sliders.forEach((el) => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointerup', onUp);
      });
      natives.forEach((el) => {
        el.removeEventListener('pointerenter', onLeave);
        el.removeEventListener('pointerleave', onEnter);
      });
    };
  }, [popupCursorOpened]);

  useAnimationFrame(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate3d(-50%, -50%, 0)`;
    }
  });

  useEffect(() => {
    if (cursorType !== 'default' && visible) {
      document.body.classList.add('no-cursor');
    } else {
      document.body.classList.remove('no-cursor');
    }
  }, [cursorType, visible]);

  return (
    <div
      ref={cursorRef}
      className={classNames('cursor', {
        'cursor--hold': holding,
        'is-visible': visible,
      })}
    >
      <div className="cursor__inner">
        <CursorSliderIcon />
      </div>
    </div>
  );
}
