import React, { type ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export interface ParallaxFrameProps {
  children: ReactNode;
  direction?: number;
  className?: string;
}

export default function ParallaxFrame({ children, direction = 1, className }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['end start', '0 1'],
  });
  const base = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const y = useTransform(base, (v) => `${v * direction}%`);

  return (
    <div style={{ overflow: 'hidden', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
      <motion.div
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', scale: 1.3, y }}
        className={className}
        ref={ref}
      >
        {children}
      </motion.div>
    </div>
  );
}
