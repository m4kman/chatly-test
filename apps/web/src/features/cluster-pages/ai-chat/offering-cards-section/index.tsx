import type { FC } from 'react';

import type { OfferingCardsSection as OfferingCardsSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { OfferingCard } from './offering-card';

export const OfferingCardsSection: FC<OfferingCardsSectionType> = ({
  title,
  subtitle,
  offeringCard,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-16 bg-linear-to-r from-[#E0EAF5B2] to-[#F5EBE0B2] px-4 py-20 tablet:px-10 laptop:p-20 desktop:p-32">
      <div className="flex w-full flex-col items-center gap-2 tablet:w-[640px] tablet:gap-4 laptop:w-[840px]">
        <h2 className="text-center text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl">
          {title}
        </h2>
        <p className="text-center text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg">
          {subtitle}
        </p>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 tablet:flex-row laptop:gap-6">
        {offeringCard.map((card) => (
          <OfferingCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};
