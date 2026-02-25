import type { CarouselApi } from '@/components/carousel';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useCallback, useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useChatMediaCarouselStore } from '@/stores/chat-media-carousel-store';

export const useSystemMessageMediaCarousel = () => {
  const { index, items, type } = useChatMediaCarouselStore();
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [currentIndex, setCurrentIndex] = useState(() => index);

  const { isDialogOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen(DialogName.CHAT_MEDIA_CAROUSEL),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const setIsDialogOpen = useCallback(
    (isOpen: boolean) => setDialogOpen(DialogName.CHAT_MEDIA_CAROUSEL, isOpen),
    [setDialogOpen]
  );

  const onSelect = useCallback(() => {
    if (!carouselApi) return;

    setCurrentIndex(carouselApi.selectedScrollSnap());
  }, [carouselApi]);

  useEffect(() => {
    if (!carouselApi) return () => {};

    carouselApi.on('select', onSelect);

    return () => {
      carouselApi.off('select', onSelect);
    };
  }, [carouselApi, onSelect]);

  useEffect(() => {
    setCurrentIndex(index);
  }, [index]);

  return {
    index,
    isDialogOpen,
    items,
    type,
    setIsDialogOpen,
    setCarouselApi,
    currentIndex,
  };
};
