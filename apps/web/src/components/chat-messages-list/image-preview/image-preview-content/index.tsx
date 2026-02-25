import type { FC, MouseEventHandler } from 'react';
import { DownloadIcon } from '@repo/icons/download';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import { Spinner } from '@/components/spinner';

interface ImagePreviewContentProps {
  src: string;
  title?: string;
  messageId: string;
  type: 'system_image' | 'user_image';
  aspectRatio: string;
  width?: number;
  handleImageDownload: MouseEventHandler<HTMLButtonElement>;
  isInProgress: boolean;
  isSourcePanel?: boolean;
  isDownload: boolean;
}
export const ImagePreviewContent: FC<ImagePreviewContentProps> = ({
  src,
  title,
  messageId,
  type,
  aspectRatio,
  width,
  handleImageDownload,
  isInProgress,
  isDownload,
  isSourcePanel = false,
}) => {
  return (
    <div
      className="relative flex max-h-[85vh] max-w-[90vw] items-center justify-center"
      style={{
        aspectRatio: aspectRatio ?? '1/1',
      }}
    >
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden',
          {
            'tablet:max-w-[500px] desktop-sm:max-w-[1000px] xl:max-w-[1500px]':
              isSourcePanel,
          }
        )}
        style={{
          aspectRatio: aspectRatio ?? '1/1',
          width: width ?? 'auto',
        }}
      >
        <Image
          src={src}
          alt={title ?? messageId}
          className="rounded-2xl object-contain"
          fill
        />
        {type === 'system_image' && (
          <Button
            size="icon-lg"
            shape="rect"
            className={cn(
              'absolute top-4 right-4 z-10 bg-black/25 hover:bg-black/40',
              {
                hidden: !isDownload,
              }
            )}
            onClick={handleImageDownload}
          >
            {isInProgress ? (
              <Spinner />
            ) : (
              <DownloadIcon className="size-[18px] text-inverse-fixed" />
            )}
          </Button>
        )}
      </div>
    </div>
  );
};
