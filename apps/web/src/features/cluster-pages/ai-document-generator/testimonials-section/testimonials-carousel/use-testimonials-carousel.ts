'use client';

import { useItemProgress } from '@/hooks/use-item-progress';

const CYCLE_DELAY = 8000;

export const useTestimonialsCarousel = (totalSlides: number) => {
  const { sectionRef, activeIndex, progress } = useItemProgress({
    itemsCount: totalSlides,
    duration: CYCLE_DELAY,
  });

  const getNextIndices = () => {
    const next1 = ((activeIndex + 1) % totalSlides) + 1;
    const next2 = ((activeIndex + 2) % totalSlides) + 1;
    return [next1, next2];
  };

  return {
    sectionRef,
    activeIndex: activeIndex + 1,
    nextIndices: getNextIndices(),
    scrollProgress: progress,
  };
};
