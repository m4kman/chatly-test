import type { FC } from 'react';

import type { OfferingCardsSection as CapabilitiesSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import { CapabilityItem } from './capability-item';

export const CapabilitiesSection: FC<CapabilitiesSectionProps> = ({
  offeringCard,
  title,
  subtitle,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-9 px-4 py-8 tablet:p-12 desktop-sm:gap-14 desktop-sm:p-20">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-md text-secondary tablet:text-heading-xs">
          {subtitle}
        </p>
      </div>

      <div className="mx-auto flex max-w-[1130px] flex-col items-center justify-start gap-8 pb-2 laptop:flex-row">
        {offeringCard.map((card) => (
          <CapabilityItem key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};
