import type { Feed } from '@/types/strapi/feed';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useCallback, useMemo, useState } from 'react';
import { useIsDesktop, useIsLaptop } from '@/hooks/media-query';

const COLS_DESKTOP = 4;
const COLS_LAPTOP = 3;
const COLS_TABLET = 2;

export const useImageGenInspirationsGrid = () => {
  const isLaptop = useIsLaptop();
  const isDesktop = useIsDesktop();
  const [selectedImage, setSelectedImage] = useState<Feed | null>(null);
  const setDialogOpen = useDialogStore((state) => state.setDialogOpen);
  const setFullViewOpen = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.IMAGE_INSPIRATION_FULL_VIEW, open);
    },
    [setDialogOpen]
  );

  const cols = useMemo(() => {
    if (isDesktop) return COLS_DESKTOP;
    if (isLaptop) return COLS_LAPTOP;
    return COLS_TABLET;
  }, [isDesktop, isLaptop]);

  const handleSelectImage = useCallback(
    (image: Feed | null) => {
      setSelectedImage(image);
      if (image) {
        setFullViewOpen(true);
      }
    },
    [setFullViewOpen]
  );

  return {
    selectedImage,
    handleSelectImage,
    cols,
  };
};
