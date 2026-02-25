'use client';

import type { FC } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect } from 'react';

interface CounterProps {
  number: number;
  duration?: number;
}

export const Counter: FC<CounterProps> = ({ number, duration = 1 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(() => Math.round(count.get()));

  useEffect(() => {
    const controls = animate(count, number, { duration });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <motion.span>{rounded}</motion.span>;
};
