import type { RefObject } from 'react';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useRef, useState } from 'react';
import { useOnClickOutside, useWindowSize } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';

import { IMAGE_GEN_FULL_VIEW_BREAKPOINT_ADJUSTMENT } from '@/features/image-generation/full-view-modal/full-view-carousel/full-view-carousel.constants';
import { useContainerAspectDimensions } from '@/hooks/use-container-aspect-dimensions';

interface UseInspirationFullViewParams {
  aspectRatio: string;
}

export const useInspirationFullView = ({
  aspectRatio,
}: UseInspirationFullViewParams) => {
  const { width, height } = useWindowSize();
  const { isFullViewOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isFullViewOpen: state.isDialogOpen(
        DialogName.IMAGE_INSPIRATION_FULL_VIEW
      ),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const setIsFullViewOpen = useCallback(
    (open: boolean) => {
      setDialogOpen(DialogName.IMAGE_INSPIRATION_FULL_VIEW, open);
    },
    [setDialogOpen]
  );

  const [showPromptBox, setShowPromptBox] = useState(false);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const promptBoxRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const aspectRatioRef = useRef<HTMLDivElement | null>(null);

  const { calculateAdjustedDimensions, getAdjustedImageDimensions } =
    useContainerAspectDimensions();

  const { adjustedWidth, adjustedHeight } = calculateAdjustedDimensions({
    containerWidth: width,
    containerHeight: height,
    breakpointDimensionAdjustments: IMAGE_GEN_FULL_VIEW_BREAKPOINT_ADJUSTMENT,
  });

  const [aspectRatioWidth, aspectRatioHeight] = (aspectRatio ?? '0:0')
    .split(':')
    .map(Number);

  const { height: requiredHeight, width: requiredWidth } =
    getAdjustedImageDimensions({
      aspectRatio: aspectRatioWidth / aspectRatioHeight,
      containerAdjustedWidth: adjustedWidth,
      containerAdjustedHeight: adjustedHeight,
    });

  useOnClickOutside(
    [
      imageRef,
      promptBoxRef,
      actionsRef,
      aspectRatioRef,
    ] as RefObject<HTMLElement>[],
    () => {
      setIsFullViewOpen(false);
      setShowPromptBox(false);
    }
  );

  return {
    requiredWidth,
    requiredHeight,
    aspectRatioWidth,
    aspectRatioHeight,
    showPromptBox,
    setShowPromptBox,
    isFullViewOpen,
    imageRef,
    promptBoxRef,
    actionsRef,
    aspectRatioRef,
  };
};
