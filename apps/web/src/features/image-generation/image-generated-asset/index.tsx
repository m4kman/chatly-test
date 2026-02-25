'use client';

import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { CopyIcon } from '@repo/icons/copy';
import { DownloadIcon } from '@repo/icons/download';
import { Button } from '@repo/ui/button';

import { motion } from 'motion/react';

import Image from 'next/image';
import { AssetSourceMap } from '@/types/image-generation';
import { useImageGeneratedAsset } from './use-image-generated-asset';

interface ImageGeneratedAssetProps {
  assetSource: AssetSourceMap;
  assetId: string;
  assetUrl: string;
  thumbnailUrl: string;
  messageId: string;
}

export const ImageGeneratedAsset: FC<ImageGeneratedAssetProps> = ({
  assetSource,
  assetId,
  assetUrl,
  thumbnailUrl,
  messageId,
}) => {
  const {
    backgroundUrl,
    handleAssetClick,
    handleAssetDownload,
    handleRegenerate,
    copyPrompt,
    isPromptCopied,
    loading,
    dragPreviewRef,
    handleDragStart,
    previousUserMessage,
    stopDragging,
  } = useImageGeneratedAsset({
    assetId,
    messageId,
    assetUrl,
    thumbnailUrl,
  });

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={stopDragging}
      className="size-full"
    >
      <div
        ref={dragPreviewRef}
        className="pointer-events-none fixed -top-[9999px] -left-[9999px] z-9999 flex items-center gap-2 bg-surface-secondary p-4 shadow-xl"
      >
        <Image
          src={thumbnailUrl}
          alt="Drag preview"
          width={120}
          height={120}
          className="size-[120px] border border-secondary-disabled object-cover"
        />
      </div>

      <motion.div
        layout
        transition={{
          duration: 0.3,
          ease: [0.55, 0.085, 0.68, 0.53],
        }}
        data-message-id={messageId}
        className="group relative size-full overflow-hidden rounded-lg bg-primary bg-contain bg-repeat will-change-transform"
        style={
          assetSource === AssetSourceMap.BACKGROUND_REMOVE
            ? { backgroundImage: `url(${backgroundUrl})` }
            : {}
        }
      >
        <Image
          fill
          src={thumbnailUrl}
          alt="Generated Asset"
          className="-z-1 size-full cursor-pointer rounded-lg object-cover"
          onClick={handleAssetClick}
          loading="eager"
        />
        <button onClick={handleAssetClick}>
          {/* eslint-disable-next-line next/no-img-element */}
          <img
            src={assetUrl}
            alt="Generated Asset"
            className="size-full max-h-fit max-w-fit cursor-pointer rounded-lg object-cover"
            fetchPriority="high"
          />
        </button>
        <div className="absolute top-[8px] right-[8px] hidden items-center gap-1 group-hover:flex">
          <Button
            size="icon-xs"
            shape="rect"
            variant="on-image"
            onClick={() => handleAssetDownload(assetUrl)}
          >
            <DownloadIcon />
          </Button>
        </div>
        <div className="absolute bottom-[8px] left-1/2 hidden -translate-x-1/2 items-center gap-1 group-hover:flex">
          <Button
            size="xs"
            shape="rect"
            variant="on-image"
            onClick={handleRegenerate}
            disabled={loading || !previousUserMessage}
          >
            Recreate
          </Button>
          <Button
            size="xs"
            shape="rect"
            variant="on-image"
            onClick={handleAssetClick}
          >
            Edit
          </Button>
          <Button
            size="xs"
            shape="rect"
            variant="on-image"
            onClick={copyPrompt}
          >
            {isPromptCopied ? (
              <CheckIcon />
            ) : (
              <CopyIcon className="stroke-[1.5px]" />
            )}{' '}
            Prompt
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
