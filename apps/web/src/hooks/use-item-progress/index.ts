'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useIntersectionObserver } from 'usehooks-ts';

interface UseItemProgressProps {
  itemsCount: number;
  duration?: number;
  intersectionThreshold?: number;
}

export const useItemProgress = ({
  itemsCount,
  duration = 8000,
  intersectionThreshold = 0.3,
}: UseItemProgressProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const itemsCountRef = useRef(itemsCount);

  const { ref: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: intersectionThreshold,
  });

  useEffect(() => {
    itemsCountRef.current = itemsCount;
  }, [itemsCount]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % itemsCountRef.current);
  }, []);

  const animateProgress = useCallback(() => {
    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now();
    }

    const elapsed = performance.now() - startTimeRef.current;
    const currentProgress = Math.min((elapsed / duration) * 100, 100);
    setProgress(currentProgress);

    if (currentProgress < 100) {
      // eslint-disable-next-line react-hooks/immutability
      animationRef.current = requestAnimationFrame(animateProgress);
    } else {
      goToNext();
    }
  }, [duration, goToNext]);

  const resetProgress = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    startTimeRef.current = null;
    setProgress(0);
    animationRef.current = requestAnimationFrame(animateProgress);
  }, [animateProgress]);

  useEffect(() => {
    if (isIntersecting && !hasBeenInView) {
      setHasBeenInView(true);
    }
  }, [isIntersecting, hasBeenInView]);

  useEffect(() => {
    if (!hasBeenInView) return undefined;

    resetProgress();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [activeIndex, resetProgress, hasBeenInView]);

  const handleIndexChange = useCallback((index: number) => {
    if (!Number.isNaN(index)) {
      setActiveIndex(index);
    }
  }, []);

  return {
    sectionRef,
    activeIndex,
    progress,
    handleIndexChange,
    itemsCount: itemsCountRef.current,
  };
};
