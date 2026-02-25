import { useCallback } from 'react';

import { useItemProgress } from '@/hooks/use-item-progress';

const AUTOPLAY_DELAY = 8000;

export const useUserBasedFeaturesSectionList = (itemsCount: number) => {
  const { sectionRef, activeIndex, progress, handleIndexChange } =
    useItemProgress({
      itemsCount,
      duration: AUTOPLAY_DELAY,
    });

  const handleAccordionChange = useCallback(
    (value: string) => {
      const index = Number.parseInt(value.replace('item-', ''), 10);
      handleIndexChange(index);
    },
    [handleIndexChange]
  );

  return {
    sectionRef,
    selectedIndex: activeIndex,
    accordionItemProgress: progress,
    handleAccordionChange,
  };
};
