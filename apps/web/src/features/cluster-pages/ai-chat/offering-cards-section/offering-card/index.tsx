import type { FC } from 'react';
import type { OfferingCard as OfferingCardType } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

export const OfferingCard: FC<OfferingCardType> = ({
  title,
  description,
  image,
}) => {
  return (
    <div className="flex h-[186px] w-[343px] flex-col items-start justify-start gap-3 rounded-2xl border border-secondary bg-surface px-5 py-6 shadow-[0_10px_15px_0_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_10px_20px_0_rgba(0,0,0,0.08)] tablet:h-[304px] tablet:w-[218px] tablet:gap-6 tablet:py-10 laptop:h-[284px] laptop:w-[278px] desktop:h-[344px] desktop:w-[325px] desktop:px-6 desktop:py-12">
      <div className="relative size-10 shrink-0 overflow-hidden laptop:size-14 desktop:size-16">
        <Image src={image.url} alt={title} fill className="object-center" />
      </div>
      <div className="flex w-full flex-col items-start justify-center gap-1 tablet:gap-2 desktop:gap-4">
        <h3 className="text-left text-body-lg font-medium text-primary desktop:text-heading-md">
          {title}
        </h3>
        <p className="text-left text-label-sm text-primary tablet:text-body-sm laptop:text-body-md">
          {description}
        </p>
      </div>
    </div>
  );
};
