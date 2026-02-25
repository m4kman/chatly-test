import type { Dispatch, FC, RefObject, SetStateAction } from 'react';
import type { Feed } from '@/types/strapi/feed';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';

import Image from 'next/image';

import { ImageInspirationFullViewActions } from './image-inspiration-full-view-actions';

export interface ImageInspirationFullViewWrapperProps {
  setShowPromptBox?: Dispatch<SetStateAction<boolean>>;
  selectedImage: Feed;
  showActions: boolean;
  isHovered?: boolean;
  containerRef?: RefObject<HTMLDivElement | null>;
}

export const ImageInspirationFullViewWrapper: FC<
  ImageInspirationFullViewWrapperProps
> = ({
  setShowPromptBox,
  selectedImage,
  showActions,
  isHovered,
  containerRef,
}) => {
  return (
    <div
      className={cn(
        'absolute right-0 bottom-0 left-0 z-50 flex items-end justify-between gap-3 bg-linear-to-b from-transparent to-black p-6',
        {
          'p-2': isHovered,
        }
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {selectedImage.input_images.map((image) => (
            <div
              key={image}
              className={cn('size-9 rounded-[10px]', {
                'size-6 rounded-md': isHovered,
              })}
            >
              <Image
                src={getCDNUrl(image)}
                alt="Input Image"
                width={isHovered ? 24 : 36}
                height={isHovered ? 24 : 36}
                className={cn('size-full rounded-[10px] object-cover', {
                  'rounded-md': isHovered,
                })}
              />
            </div>
          ))}
        </div>
        <p className="line-clamp-1 text-label-sm text-inverse-fixed">
          {selectedImage.prompt}
        </p>
      </div>
      {showActions && (
        <ImageInspirationFullViewActions
          selectedImage={selectedImage}
          setShowPromptBox={setShowPromptBox}
          containerRef={containerRef}
        />
      )}
    </div>
  );
};
