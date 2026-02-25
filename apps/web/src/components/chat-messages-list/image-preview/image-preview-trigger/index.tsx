import type { MouseEventHandler } from 'react';
import { DownloadIcon } from '@repo/icons/download';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import { Spinner } from '@/components/spinner';

import { ImagePreviewFallback } from '../image-preview-fallback';

interface ImagePreviewTriggerProps {
  type: 'system_image' | 'user_image';
  src: string;
  title?: string;
  messageId: string;
  handleImageDownload: MouseEventHandler<HTMLButtonElement>;
  isInProgress: boolean;
  isImageLoading: boolean;
  isImageError: boolean;
  showImageFallback: boolean;
  isSourcePanel: boolean;
  aspectRatio: string;
  isPortrait: boolean;
  isLandscape: boolean;
  onClick?: (index: number) => void;
  index?: number;
  isDownload: boolean;
  placeholder?: string;
}

export const ImagePreviewTrigger = ({
  ref,
  type,
  src,
  title,
  messageId,
  handleImageDownload,
  isInProgress,
  isImageLoading,
  isImageError,
  showImageFallback,
  isSourcePanel,
  aspectRatio,
  isPortrait,
  isLandscape,
  onClick,
  index,
  isDownload,
  placeholder,
}: ImagePreviewTriggerProps & {
  ref?: React.RefObject<HTMLSpanElement | null>;
}) => {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <span
      ref={ref}
      onClick={() => onClick?.(index ?? 0)}
      role="button"
      tabIndex={0}
      className={cn(
        'relative block size-[172px] cursor-pointer overflow-hidden rounded-2xl',
        {
          'h-[136px] w-full min-w-[136px] tablet:max-w-full':
            type === 'user_image',
          'size-full max-h-64 max-w-64 tablet:max-h-96 tablet:max-w-96':
            type === 'system_image' && !isSourcePanel,
          'size-full max-h-[440px] max-w-64 tablet:max-h-[520px] tablet:max-w-[324px] laptop:max-h-[552px] laptop:max-w-[344px]':
            type === 'system_image' && isPortrait && !isSourcePanel,
          'size-full max-h-[180px] max-w-[272px] tablet:max-h-[276px] tablet:max-w-[424px] laptop:max-h-[452px] laptop:max-w-[672px] desktop:max-h-[452px] desktop:max-w-[712px]':
            type === 'system_image' && isLandscape && !isSourcePanel,
          'size-[calc(50%-4px)] tablet:size-[calc(25%-4px)] desktop-sm:size-[calc(50%-4px)]':
            isSourcePanel,
        }
      )}
      style={{
        aspectRatio: isSourcePanel ? '1/1' : (aspectRatio ?? '1/1'),
      }}
    >
      <span className="group/image-preview block size-full">
        {type === 'system_image' && (
          <Button
            size="icon-sm"
            className={cn(
              'invisible absolute top-2 right-2 z-10 bg-black/50 p-2 group-hover/image-preview:visible hover:bg-black/40',
              {
                hidden: !isDownload,
              }
            )}
            onClick={handleImageDownload}
          >
            {isInProgress ? (
              <Spinner />
            ) : (
              <DownloadIcon className="size-[18px] text-inverse-fixed dark:text-primary" />
            )}
          </Button>
        )}
        {showImageFallback ? (
          <ImagePreviewFallback
            loading={isImageLoading}
            error={isImageError}
            placeholder={placeholder}
          />
        ) : (
          <Image
            src={src}
            alt={title ?? messageId}
            fill
            className="object-cover hover:zoom-in-[24%]"
          />
        )}
      </span>
    </span>
  );
};

ImagePreviewTrigger.displayName = 'ImagePreviewTrigger';
