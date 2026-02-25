import type { FC } from 'react';
import type { Feed } from '@/types/strapi/feed';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';
import { memo } from 'react';
import { ImageInspirationFullViewWrapper } from '@/features/image-generation/image-inspiration-full-view-wrapper';
import { useImageGenInspiration } from '@/hooks/use-image-gen-inspiration';

interface ImageCardProps {
  asset: Feed;
}

export const ImageCard: FC<ImageCardProps> = memo(({ asset }) => {
  const { newUrl, blurHashUrl, isLoaded, setIsLoaded } = useImageGenInspiration(
    {
      imageUrl: asset.image,
      styleId: asset.style_id,
      blurHash: asset.blurhash,
    }
  );

  return (
    <div className="group relative size-full overflow-hidden rounded-lg">
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-300',
          isLoaded ? 'opacity-0' : 'opacity-100'
        )}
      />

      <Image
        src={getCDNUrl(newUrl)}
        alt={asset.prompt}
        fill
        className={cn(
          'cursor-pointer object-cover transition-all duration-300 hover:scale-105',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
        placeholder="blur"
        onLoad={() => setIsLoaded(true)}
        blurDataURL={blurHashUrl ?? undefined}
      />
      <div className="opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        <ImageInspirationFullViewWrapper
          selectedImage={asset}
          showActions={false}
          isHovered
        />
      </div>
    </div>
  );
});

ImageCard.displayName = 'ImageCard';
