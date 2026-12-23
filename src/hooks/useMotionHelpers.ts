import { useEffect, useState } from 'react';
import { type MotionValue, useTransform } from 'framer-motion';

export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

export function useParallax(
  scrollYProgress: MotionValue<number>,
  distance: number,
  startAtZero = false,
  factor = 1
): MotionValue<number> {
  return useTransform(
    scrollYProgress,
    [0, 1],
    [startAtZero ? 0 : -distance, distance].map((v) => v * factor)
  );
}
