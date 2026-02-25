import type { RefObject } from 'react';
import type { ImageGenFinishedStatus } from '@/schemas/image-generation';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { MESSAGE_ROLES } from '@repo/constants/common';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { SubscriptionProductType } from '@repo/types/subscription';
import { useCallback, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { toast } from '@/components/toast';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useExportAnalytics } from '@/hooks/analytics/use-export-analytics';
import {
  DEFAULT_PROMPT_TEXT,
  DEFAULT_UPLOAD_FILE_TYPES,
  ExportTrigger,
} from '@/hooks/analytics/use-export-analytics.constants';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useAssetDownload } from '@/hooks/use-asset-download';
import { useCanvasDownload } from '@/hooks/use-canvas-download';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { AssetSourceMap, ImageGenStatus } from '@/types/image-generation';

interface UseFullViewTopBarParams {
  asset?: AssetStatusReturnType['asset'];
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

export const useFullViewTopBar = ({
  asset,
  canvasRef,
}: UseFullViewTopBarParams) => {
  const [loading, setLoading] = useState<string>();
  const [showEnhanceDisabledTooltip, setShowEnhanceDisabledTooltip] =
    useState(false);
  const [isTopBarDropdownOpen, setIsTopBarDropdownOpen] = useState(false);
  const {
    removeBackground,
    messages,
    upscaleAsset,
    loading: globalLoading,
  } = useImageGenContext();
  const { isSubscriptionActive, activePlanName } = useUserSubscriptionInfo();
  const { hasEnoughCredits } = usePromptLimits();
  const openDialog = useDialogStore((state) => state.openDialog);

  const openImageGenLimitModal = useCallback(() => {
    openDialog(DialogName.DAILY_LIMIT);
  }, [openDialog]);
  const {
    backgroundRemover: backgroundRemoverCost,
    upscaler: upscalerCost,
    imageGenModels,
  } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      ...state.globalConfig.imageGen.credits,
      imageGenModels: state.imageGenModels,
    }))
  );

  const shouldShowProTag =
    !isSubscriptionActive ||
    activePlanName === SubscriptionProductType.STARTER ||
    activePlanName === SubscriptionProductType.BASIC;

  const isAssetFinished = asset?.message === ImageGenStatus.FINISHED;

  const isBackgroundRemovable =
    isAssetFinished &&
    asset?.source_id !== AssetSourceMap.BACKGROUND_REMOVE &&
    !globalLoading;

  const is4kModel = useMemo(() => {
    const assetModel = imageGenModels.find(
      (model) => model.styleId === asset?.parameters.style_id?.[0]
    );
    return assetModel?.is4k ?? false;
  }, [asset, imageGenModels]);

  const isUpscalable =
    isAssetFinished &&
    asset.source_id !== AssetSourceMap.IMAGE_UPSCALE &&
    !globalLoading &&
    !is4kModel;

  const { handleAssetDownload: handleAssetDownloadFromUrl } =
    useAssetDownload();
  const { downloadCanvas } = useCanvasDownload();
  const { trackExport, getPromptAndFileTypes } = useExportAnalytics();

  const handleAssetDownload = useCallback(
    async (fileName?: string) => {
      try {
        await downloadCanvas(
          canvasRef.current,
          fileName ?? asset?.message_id ?? 'image'
        );
      } catch {
        if (asset?.message === ImageGenStatus.FINISHED) {
          await handleAssetDownloadFromUrl(
            asset.url.generation[0],
            asset.message_id
          );
        } else {
          toast.error('Failed to download image');
        }
      }

      if (asset) {
        const relatedSystemResponseIndex = messages.findIndex(
          (m) => m.id === asset.message_id
        );
        const previousUserMessage = messages[relatedSystemResponseIndex - 1];
        const isUserMessage = previousUserMessage.role === MESSAGE_ROLES.USER;

        if (!isUserMessage) {
          trackExport({
            feature: FeatureList.IMAGE_GENERATION,
            trigger: ExportTrigger.DOWNLOAD_BUTTON,
            prompt_text: DEFAULT_PROMPT_TEXT,
            upload_file_type: DEFAULT_UPLOAD_FILE_TYPES,
          });
          return;
        }

        const { promptText, uploadFileTypes } =
          getPromptAndFileTypes(previousUserMessage);

        trackExport({
          feature: FeatureList.IMAGE_GENERATION,
          trigger: ExportTrigger.DOWNLOAD_BUTTON,
          prompt_text: promptText,
          upload_file_type: uploadFileTypes,
        });
      }
    },
    [
      downloadCanvas,
      canvasRef,
      asset,
      handleAssetDownloadFromUrl,
      messages,
      getPromptAndFileTypes,
      trackExport,
    ]
  );

  const handleClick = useCallback(
    async (
      callback: (asset: ImageGenFinishedStatus) => Promise<void>,
      identifier: string,
      toastMessage: string
    ) => {
      setLoading(identifier);

      if (isAssetFinished) {
        await callback(asset);
        toast.success(toastMessage);
      }

      setLoading('');
    },
    [asset, isAssetFinished]
  );

  const handleBackgroundRemove = useCallback(async () => {
    if (shouldShowProTag || !hasEnoughCredits(backgroundRemoverCost)) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.REMOVE_BACKGROUND
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.REMOVE_BG_USED
      );
      openImageGenLimitModal();
      return;
    }
    await handleClick(removeBackground, 'bg-removal', 'Removing background..');
  }, [
    handleClick,
    removeBackground,
    hasEnoughCredits,
    shouldShowProTag,
    backgroundRemoverCost,
    openImageGenLimitModal,
  ]);

  const handleUpscale = useCallback(async () => {
    if (shouldShowProTag || !hasEnoughCredits(upscalerCost)) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.UPSCALE
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.UPSCALE_USED
      );
      openImageGenLimitModal();
      return;
    }
    await handleClick(upscaleAsset, 'upscale-asset', 'Enhancing image..');
  }, [
    handleClick,
    upscaleAsset,
    hasEnoughCredits,
    openImageGenLimitModal,
    shouldShowProTag,
    upscalerCost,
  ]);

  return {
    handleClick,
    loading,
    isAssetFinished,
    handleAssetDownload,
    shouldShowProTag,
    handleBackgroundRemove,
    handleUpscale,
    isBackgroundRemovable,
    isUpscalable,
    is4kModel,
    showEnhanceDisabledTooltip,
    setShowEnhanceDisabledTooltip,
    isTopBarDropdownOpen,
    setIsTopBarDropdownOpen,
  };
};
