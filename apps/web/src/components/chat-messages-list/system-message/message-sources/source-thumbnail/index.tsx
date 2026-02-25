import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

import { getCitationFavicon } from '@/utils/chat';

import { useSourceThumbnail } from './use-source-thumbnail';

interface MessageSourceThumbnailProps {
  src: string;
}

export const MessageSourceThumbnail: FC<MessageSourceThumbnailProps> = ({
  src,
}) => {
  const { hasImageLoaded, onImageLoad } = useSourceThumbnail();
  return (
    <div
      className={cn(
        `relative -ml-1 size-[18px] overflow-hidden rounded-full first:ml-0`,
        {
          'bg-fill-tertiary-hover': !hasImageLoaded,
        }
      )}
      key={src}
    >
      <Image
        src={getCitationFavicon(src)}
        alt="Source icon"
        fill
        className="rounded-full object-cover"
        onLoad={onImageLoad}
      />
    </div>
  );
};
