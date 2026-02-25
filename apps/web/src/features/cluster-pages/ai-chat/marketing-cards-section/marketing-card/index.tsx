import type { FC } from 'react';
import type { MarketingCard as MarketingCardType } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

export const MarketingCard: FC<MarketingCardType> = ({
  title,
  description,
  image,
}) => {
  return (
    <div className="group flex w-[311px] flex-col items-center justify-start gap-6 tablet:w-[378px] laptop:w-[272px] desktop:w-[378px]">
      <div className="relative flex w-full flex-col items-center justify-center">
        <div className="relative h-[304px] w-full overflow-hidden rounded-[20px] transition-shadow duration-300 group-hover:shadow-[0_10px_20px_0_rgba(0,0,0,0.08)]">
          <Image src={image.url} alt={title} fill className="object-cover" />
        </div>
        <div className="absolute right-0 bottom-0 left-0 z-10 h-[87px] w-full bg-linear-to-t from-white to-transparent transition-opacity duration-300 group-hover:opacity-0" />
      </div>
      <div className="flex flex-col items-start justify-center gap-3">
        <h3 className="text-left text-heading-xs text-primary tablet:font-medium laptop:text-body-lg desktop:text-heading-sm desktop:font-semibold">
          {title}
        </h3>
        <p className="text-left text-body-sm text-secondary laptop:text-label-sm desktop:text-body-md">
          {description}
        </p>
      </div>
    </div>
  );
};
