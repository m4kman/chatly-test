import type { FC } from 'react';
import type { AssetStatusReturnType } from '@/services/asset-services/asset-services.types';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

import Image from 'next/image';
import { ImageGenStatus } from '@/types/image-generation';

import { ImageGenerationStatus } from '../image-generation-status';

interface ImageGenerationMessageDesktopProps {
  data: AssetStatusReturnType['message'];
  isFinished?: boolean;
}

export const ImageGenerationMessageDesktop: FC<
  ImageGenerationMessageDesktopProps
> = ({ data, isFinished }) => {
  return (
    <div className="hidden items-center gap-3 tablet:flex">
      <div className={cn('flex w-20', { 'w-14': data.length === 1 })}>
        {data.map((asset, index) => {
          if (asset.message !== ImageGenStatus.FINISHED)
            return (
              <Skeleton
                key={asset.id}
                className={cn(
                  'max-h-12 min-h-12 max-w-12 min-w-12 -rotate-[8deg] overflow-hidden rounded-xl border border-primary-hover bg-surface-elevated duration-1000',
                  {
                    '-translate-x-5 rotate-[8deg]': index,
                  }
                )}
              />
            );

          return (
            <div
              key={asset.id}
              className={cn(
                'relative size-[42.5px] shrink-0 -rotate-[8deg] overflow-hidden rounded-xl border border-primary-hover',
                {
                  '-translate-x-5 rotate-[8deg]': index,
                }
              )}
            >
              <Image
                src={asset.url.thumbnail[0]}
                alt="Generated Thumbnail"
                fill
                className="object-cover"
              />
            </div>
          );
        })}
      </div>
      <ImageGenerationStatus
        totalLength={data.length}
        isFinished={isFinished}
      />
    </div>
  );
};
