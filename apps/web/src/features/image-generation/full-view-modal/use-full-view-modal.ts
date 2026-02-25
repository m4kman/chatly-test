import type { MouseEvent } from 'react';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useQueryState } from 'nuqs';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { useImageFullViewModalContext } from '@/contexts/image-full-view-modal-context';
import { useImageGenConfigContext } from '@/contexts/image-generation/image-gen-config-context';
import { useIsOnlyMobile } from '@/hooks/media-query';
import { DEFAULT_ADJUSTMENT_VALUES } from './full-view-modal.constant';
import { useAdjustment } from './use-adjustment';

export const useFullViewModal = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentAsset, setCurrentAsset] =
    useState<AssetStatusReturnType['asset']>();
  const [assetId, setAssetId] = useQueryState('id');
  const { currentAspectRatio } = useImageGenConfigContext();

  const { chatAssets } = useImageFullViewModalContext();
  const isOnlyMobile = useIsOnlyMobile();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const promptBoxRef = useRef<HTMLDivElement>(null);

  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const sourceImageRef = useRef<HTMLImageElement | null>(null);

  const { setFullViewDialogOpen, isFullViewDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isFullViewDialogOpen: state.isDialogOpen(
        DialogName.FULL_VIEW_IMAGE_DIALOG
      ),
      setFullViewDialogOpen: state.setDialogOpen,
    }))
  );

  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );

  const {
    adjustmentFormHook,
    createCheckpoint,
    handleUndo,
    canUndo,
    handleAdjustClick,
    setHistory,
    setIsAdjustDropdownOpen,
    isAdjustDropdownOpen,
  } = useAdjustment({
    canvasRef,
    currentAsset,
    setIsImageLoaded,
    sourceImageRef,
  });

  const resetFullViewModal = useCallback(() => {
    setAssetId(null);
    adjustmentFormHook.reset();
    setHistory([DEFAULT_ADJUSTMENT_VALUES]);
    setIsAdjustDropdownOpen(false);
    setIsImageLoaded(false);
    setFullViewDialogOpen(DialogName.FULL_VIEW_IMAGE_DIALOG, false);
  }, [
    adjustmentFormHook,
    setHistory,
    setIsAdjustDropdownOpen,
    setIsImageLoaded,
    setFullViewDialogOpen,
    setAssetId,
  ]);

  const toggleFullViewModal = async (open: boolean) => {
    setFullViewDialogOpen(DialogName.FULL_VIEW_IMAGE_DIALOG, open);
    if (!open) {
      resetFullViewModal();
    }
  };

  const handleOutsideClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target;
    if (!(target instanceof Node)) return;

    const promptBoxArea = promptBoxRef.current;
    const canvasArea = canvasRef.current;

    if (
      promptBoxArea?.contains(target) ||
      canvasArea?.contains(target) ||
      (target instanceof Element && target.closest('button'))
    ) {
      return;
    }
    resetFullViewModal();
  };

  useEffect(() => {
    setCurrentAsset(() =>
      Object.values(chatAssets)
        .flat()
        .find((asset) => asset.id === assetId)
    );
  }, [assetId, chatAssets]);

  return {
    carouselRef,
    open: isFullViewDialogOpen,
    setOpen: toggleFullViewModal,
    currentAsset,
    currentAspectRatio,
    canvasRef,
    promptBoxRef,
    adjustmentFormHook,
    isAdjustDropdownOpen,
    setIsAdjustDropdownOpen,
    createCheckpoint,
    handleUndo,
    canUndo,
    handleAdjustClick,
    isImageLoaded,
    handleOutsideClick,
    externalLinks,
    isOnlyMobile,
  };
};
