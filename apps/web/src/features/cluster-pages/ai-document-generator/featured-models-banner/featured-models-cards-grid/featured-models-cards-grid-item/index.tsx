import type { FC } from 'react';
import Image from 'next/image';

interface FeaturedModelsCardsGridItemProps {
  imageUrl: string;
  title: string;
}
export const FeaturedModelsCardsGridItem: FC<
  FeaturedModelsCardsGridItemProps
> = ({ imageUrl, title }) => {
  return (
    <div className="flex h-[200px] w-[170px] flex-col items-center justify-center gap-2 border border-inverse-hover p-5 select-none">
      <div className="flex size-[60px] items-center justify-center rounded-full bg-primary">
        <div className="relative size-10">
          <Image src={imageUrl} alt={title} fill className="object-contain" />
        </div>
      </div>
      <span className="text-center text-body-md text-inverse tablet:text-label-sm desktop-sm:text-body-sm">
        {title}
      </span>
    </div>
  );
};
