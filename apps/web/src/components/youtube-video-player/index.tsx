import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

import { useYoutubeVideoPlayer } from './use-youtube-video-player';

interface YouTubeVideoPlayerProps extends PropsWithClassName {
  src: string;
  title: string;
}

export const YouTubeVideoPlayer: FC<YouTubeVideoPlayerProps> = ({
  src,
  title,
  className,
}) => {
  const { embedUrl, isLoaded, onLoad } = useYoutubeVideoPlayer({ src });

  return (
    <div
      className={cn('flex size-full flex-col space-y-2 rounded-2xl', className)}
    >
      {!isLoaded && <Skeleton className="size-full rounded-2xl" />}
      <iframe
        src={embedUrl}
        title={title}
        className={cn('size-full rounded-2xl object-cover', {
          hidden: !isLoaded,
        })}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={onLoad}
      />
    </div>
  );
};
