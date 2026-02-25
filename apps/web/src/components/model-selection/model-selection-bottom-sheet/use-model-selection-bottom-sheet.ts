import { useCallback, useRef, useState } from 'react';

import { useCurrentPageModels } from '@/hooks/use-current-page-models';
import { useSearch } from '@/hooks/use-search';

export const useModelSelectionBottomSheet = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) => {
  const { searchText, handleSearch } = useSearch(isOpen);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const touchStartY = useRef<number | null>(null);
  const dragThreshold = 50;
  const { feature } = useCurrentPageModels();

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartY.current === null) return;

      const currentY = e.touches[0].clientY;
      const deltaY = currentY - touchStartY.current;

      if (deltaY > dragThreshold) {
        touchStartY.current = null;
        setIsOpen(false);
      }
    },
    [setIsOpen]
  );

  const handleTouchEnd = useCallback(() => {
    touchStartY.current = null;
  }, []);

  return {
    feature,
    searchText,
    handleSearch,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    selectedProvider,
    setSelectedProvider,
  };
};
