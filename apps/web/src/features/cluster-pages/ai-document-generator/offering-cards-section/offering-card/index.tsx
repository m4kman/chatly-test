import type { FC } from 'react';
import type { OfferingCardsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

export const OfferingCard: FC<OfferingCardsSection['offeringCard'][number]> = ({
  title,
  description,
  image,
}) => {
  return (
    <div className="group flex max-w-[343px] flex-col items-start gap-4 tablet:max-w-none desktop-sm:flex-1">
      <div className="relative aspect-343/456 h-[455px] w-full overflow-hidden rounded-2xl tablet:h-auto">
        <Image
          src={image.url}
          alt={title}
          fill
          className="size-full object-contain transition-all duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-start gap-3">
        <h3 className="text-body-md font-semibold tablet:text-heading-sm desktop-sm:font-medium">
          {title}
        </h3>
        <p className="text-body-xs text-secondary tablet:text-body-md">
          {description}
        </p>
      </div>
    </div>
  );
};
