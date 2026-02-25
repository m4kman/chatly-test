import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { PlayFilledIcon } from '@repo/icons/play-filled-icon';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import { getYouTubeVideoThumbnail } from './video-thumbnail.utils';

interface VideoThumbnailProps extends PropsWithClassName {
  src: string;
  title: string;
}

export const VideoThumbnail: FC<VideoThumbnailProps> = ({
  src,
  title,
  className,
}) => {
  const thumbnailUrl = getYouTubeVideoThumbnail(src);

  return (
    <div
      className={cn(
        'group/video relative flex size-full items-center justify-center overflow-hidden rounded-2xl',
        className
      )}
    >
      <Image src={thumbnailUrl} alt={title} fill loading="eager" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 rounded-t-2xl bg-linear-to-b from-black/90 via-black/40 to-transparent px-3 py-2 text-xs font-medium text-white opacity-0 transition-opacity duration-150 ease-out group-hover/video:opacity-100">
        <p className="truncate">{title}</p>
      </div>

      <div className="z-20 flex size-12 items-center justify-center rounded-full bg-black/40 p-3 backdrop-blur-md">
        <PlayFilledIcon className="text-white" />
      </div>
    </div>
  );
};
