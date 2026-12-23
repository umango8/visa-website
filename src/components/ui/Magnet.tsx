import React, { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { useAnimationFrame } from 'framer-motion';
import { viewport } from '@/lib/viewport';

export interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function Magnet({ children, className, ...rest }: MagnetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [targetEl, setTargetEl] = useState<HTMLElement | null>(null);
  const targetPos = useRef({ x: viewport.width / 2, y: viewport.height / 2 });
  const currentPos = useRef({ x: viewport.width / 2, y: viewport.height / 2 });

  useEffect(() => {
    setTargetEl(containerRef.current?.querySelector<HTMLElement>('.js-magnet-image') || null);
  }, []);

  useAnimationFrame(() => {
    if (!targetEl) return;
    currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.1;
    currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.1;
    targetEl.style.transform = `translate3d(${currentPos.current.x / 200}%, ${
      currentPos.current.y / 100
    }%, 0) scale(1.1)`;
  });

  return (
    <div
      {...rest}
      ref={containerRef}
      className={classNames(className, 'magnet-inner')}
      onPointerMove={(e) => {
        if (!targetEl) return;
        targetPos.current.x = e.clientX - window.innerWidth / 2;
        targetPos.current.y = e.clientY - window.innerHeight / 2;
      }}
    >
      {children}
    </div>
  );
}
