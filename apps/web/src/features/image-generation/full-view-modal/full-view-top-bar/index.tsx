import type { FC, RefObject } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { DownloadIcon } from '@repo/icons/download';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';

import { DialogClose } from '@repo/ui/dialog';
import { WithTooltip } from '@repo/ui/tooltip';
import { Spinner } from '@/components/spinner';
import { useIsOnlyMobile } from '@/hooks/media-query';
import { ImageGenStatus } from '@/types/image-generation';

import { AdjustDropdown } from './adjust-dropdown';
import { ProBannerWrapper } from './pro-banner-wrapper';
import { TopBarDropdown } from './top-bar-dropdown';
import { useFullViewTopBar } from './use-full-view-top-bar';

interface FullViewTopBarProps {
  asset?: AssetStatusReturnType['asset'];
  adjustmentFormHook: UseFormReturn<ImageAdjustmentSchemaType>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isAdjustDropdownOpen: boolean;
  onUndo: () => void;
  canUndo: boolean;
  onCreateCheckpoint: () => void;
  handleAdjustClick: () => void;
}

export const FullViewTopBar: FC<FullViewTopBarProps> = ({
  asset,
  adjustmentFormHook,
  canvasRef,
  isAdjustDropdownOpen,
  onUndo,
  canUndo,
  onCreateCheckpoint,
  handleAdjustClick,
}) => {
  const {
    loading,
    isAssetFinished,
    isBackgroundRemovable,
    isUpscalable,
    handleAssetDownload,
    handleBackgroundRemove,
    handleUpscale,
    shouldShowProTag,
    is4kModel,
    showEnhanceDisabledTooltip,
    setShowEnhanceDisabledTooltip,
    isTopBarDropdownOpen,
    setIsTopBarDropdownOpen,
  } = useFullViewTopBar({
    asset,
    canvasRef,
  });
  const isOnlyMobile = useIsOnlyMobile();

  return (
    <div className="flex w-full justify-between px-3 py-2.5 tablet:px-0">
      <DialogClose asChild>
        <Button variant="icon-ghost" size="icon-md">
          <XIcon />
          <span className="sr-only">Close</span>
        </Button>
      </DialogClose>
      <div className="flex gap-2">
        <TopBarDropdown
          shouldShowProTag={shouldShowProTag}
          handleBackgroundRemove={handleBackgroundRemove}
          handleUpscale={handleUpscale}
          isUpscalable={isUpscalable}
          isBackgroundRemovable={isBackgroundRemovable}
          handleAdjustClick={handleAdjustClick}
          isTopBarDropdownOpen={isTopBarDropdownOpen}
          isOnlyMobile={isOnlyMobile}
          setIsTopBarDropdownOpen={setIsTopBarDropdownOpen}
        />
        <AdjustDropdown
          shouldShowProTag={shouldShowProTag}
          isAdjustDropdownOpen={isAdjustDropdownOpen}
          formHook={adjustmentFormHook}
          onUndo={onUndo}
          canUndo={canUndo}
          onCreateCheckpoint={onCreateCheckpoint}
          handleAdjustClick={handleAdjustClick}
        />
        <ProBannerWrapper shouldShowProTag={shouldShowProTag}>
          <Button
            variant="outline"
            size="sm"
            shape="pill"
            className="w-[166px]"
            onClick={handleBackgroundRemove}
            disabled={!isBackgroundRemovable}
          >
            {loading === 'bg-removal' ? <Spinner /> : 'Remove Background'}
          </Button>
        </ProBannerWrapper>

        <ProBannerWrapper shouldShowProTag={shouldShowProTag}>
          <div
            onMouseEnter={() =>
              is4kModel && setShowEnhanceDisabledTooltip(true)
            }
            onMouseLeave={() =>
              is4kModel && setShowEnhanceDisabledTooltip(false)
            }
          >
            <WithTooltip
              content="Enhance is disabled for 4K models"
              tooltipProps={{ open: showEnhanceDisabledTooltip }}
            >
              <Button
                variant="outline"
                size="sm"
                shape="pill"
                className="w-[104px]"
                disabled={!isUpscalable}
                onClick={handleUpscale}
              >
                {loading === 'upscale-asset' ? <Spinner /> : 'Enhance'}
              </Button>
            </WithTooltip>
          </div>
        </ProBannerWrapper>

        <Button
          variant="primary"
          size="sm"
          shape="pill"
          className="flex gap-1.5"
          onClick={() =>
            asset?.message === ImageGenStatus.FINISHED
              ? handleAssetDownload(asset?.message_id)
              : null
          }
          disabled={!isAssetFinished}
        >
          <DownloadIcon className="size-[18px]" />
          Download
        </Button>
      </div>
    </div>
  );
};
