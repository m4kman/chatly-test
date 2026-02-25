import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import Image from 'next/image';

interface CarouselMediaProps {
  image: string;
  video: string;
  title: string;
  shouldUseImages: boolean;
}

export const CarouselMedia: FC<CarouselMediaProps> = ({
  image,
  video,
  title,
  shouldUseImages,
}) => {
  return (
    <div
      key={title}
      className={cn(
        'animate-fade-in relative flex h-[626px] w-[240px] items-center justify-center overflow-hidden py-[26px] opacity-0 tablet:h-[297px] tablet:w-[646px] laptop:h-[357px] laptop:w-[780px] laptop:py-0 desktop-sm:h-[297px] desktop-sm:w-[646px] desktop-sm:py-[26px]',
        {
          'h-full max-h-[626px]': !shouldUseImages,
        }
      )}
    >
      {shouldUseImages ? (
        <Image
          className="size-full object-contain"
          fill
          alt={title}
          src={image}
        />
      ) : (
        <video
          className="size-full object-contain"
          autoPlay
          loop
          muted
          src={video}
        />
      )}
    </div>
  );
};
