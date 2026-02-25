import type { Dispatch, RefObject, SetStateAction } from 'react';
import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { typedObjectKeys } from '@repo/utils/object';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { useForm } from 'react-hook-form';
import { useIsOnlyMobile } from '@/hooks/media-query';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { ImageAdjustmentSchema } from '@/schemas/image-adjustment';

import { applyFiltersToCanvas } from '@/utils/image-filters';
import { DEFAULT_ADJUSTMENT_VALUES } from './full-view-modal.constant';

interface UseAdjustmentProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  sourceImageRef: RefObject<HTMLImageElement | null>;
  currentAsset: AssetStatusReturnType['asset'] | undefined;
  setIsImageLoaded: Dispatch<SetStateAction<boolean>>;
}
export const useAdjustment = ({
  canvasRef,
  sourceImageRef,
  currentAsset,
  setIsImageLoaded,
}: UseAdjustmentProps) => {
  const [isAdjustDropdownOpen, setIsAdjustDropdownOpen] = useState(false);

  const { isSubscriptionActive, activePlanName } = useUserSubscriptionInfo();

  const setImageGenLimitModalOpen = useDialogStore(
    (state) => state.setDialogOpen
  );

  const shouldShowProTag =
    !isSubscriptionActive ||
    activePlanName === SubscriptionProductType.STARTER ||
    activePlanName === SubscriptionProductType.BASIC;

  const isOnlyMobile = useIsOnlyMobile();

  const [history, setHistory] = useState<ImageAdjustmentSchemaType[]>([
    DEFAULT_ADJUSTMENT_VALUES,
  ]);
  const adjustmentFormHook = useForm<ImageAdjustmentSchemaType>({
    resolver: zodResolver(ImageAdjustmentSchema),
    defaultValues: DEFAULT_ADJUSTMENT_VALUES,
    mode: 'onChange',
  });

  const createCheckpoint = useCallback(() => {
    const currentValues = adjustmentFormHook.getValues();

    const lastCheckpoint = history[history.length - 1];
    const hasChanged = typedObjectKeys(currentValues).some(
      (key) => currentValues[key] !== lastCheckpoint?.[key]
    );

    if (hasChanged) {
      const newHistory = [...history];
      newHistory.push(currentValues);
      setHistory(newHistory);
    }
  }, [adjustmentFormHook, history]);

  const handleUndo = useCallback(() => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setHistory(newHistory);
      const previousState = newHistory[newHistory.length - 1];
      adjustmentFormHook.reset(previousState);
    }
  }, [history, adjustmentFormHook]);

  const canUndo = useMemo(() => history.length > 1, [history]);

  const handleAdjustClick = () => {
    if (shouldShowProTag) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_ADJUST
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.ADJUST_USED
      );
      setImageGenLimitModalOpen(DialogName.DAILY_LIMIT, true);
      return;
    }

    setIsAdjustDropdownOpen(!isAdjustDropdownOpen);
  };

  // Load the source image when asset changes
  useLayoutEffect(() => {
    if (
      !currentAsset ||
      !('url' in currentAsset) ||
      !currentAsset.url?.generation?.[0]
    ) {
      sourceImageRef.current = null;
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.loading = 'eager';
    img.onload = () => {
      setIsImageLoaded(true);
      sourceImageRef.current = img;
      if (canvasRef.current) {
        applyFiltersToCanvas(
          canvasRef.current,
          img,
          adjustmentFormHook.getValues()
        );
      }
    };

    img.src = currentAsset.url.generation[0];
  }, [
    currentAsset,
    adjustmentFormHook,
    setIsImageLoaded,
    canvasRef,
    sourceImageRef,
  ]);

  // Watch form values and apply filters in real-time
  useEffect(() => {
    const subscribeToAdjustmentForm = adjustmentFormHook.watch((values) => {
      const refToEdit = canvasRef;
      if (refToEdit.current && sourceImageRef.current) {
        applyFiltersToCanvas(refToEdit.current, sourceImageRef.current, values);
      }
    });

    return () => subscribeToAdjustmentForm.unsubscribe();
  }, [
    adjustmentFormHook,
    isOnlyMobile,
    isAdjustDropdownOpen,
    canvasRef,
    sourceImageRef,
  ]);

  return {
    applyFiltersToCanvas,
    adjustmentFormHook,
    createCheckpoint,
    handleUndo,
    canUndo,
    handleAdjustClick,
    setHistory,
    setIsAdjustDropdownOpen,
    isAdjustDropdownOpen,
  };
};
