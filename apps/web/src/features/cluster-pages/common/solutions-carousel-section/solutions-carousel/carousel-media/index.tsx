import type { FC } from 'react';
import Image from 'next/image';

interface CarouselMediaProps {
  image: string;
  video: string;
  title: string;
}

export const CarouselMedia: FC<CarouselMediaProps> = ({
  image,
  video,
  title,
}) => {
  return (
    <div
      key={title}
      className="relative h-[182px] w-[343px] animate-zoom-in tablet:static tablet:h-[314px] tablet:w-[688px] laptop:h-[395px] laptop:w-[768px] desktop:h-[522px] desktop:w-[1142px]"
    >
      <video
        className="hidden size-full object-contain tablet:block"
        autoPlay
        loop
        muted
        src={video}
      />
      <Image
        className="block size-full object-contain tablet:hidden"
        fill
        alt={title}
        src={image}
      />
    </div>
  );
};
