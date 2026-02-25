import type { FC } from 'react';
import type { OfferingCardsSection as OfferingCardsSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import Link from 'next/link';

import { DynamicHeightButton } from '../../common/dynamic-height-button';

import { OfferingCard } from './offering-card';

export const OfferingCardsSection: FC<OfferingCardsSectionType> = ({
  title,
  subtitle,
  offeringCard,
  ctaButtonText,
  ctaButtonUrl,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-8 tablet:gap-12 tablet:px-8 tablet:py-12 desktop-sm:gap-16 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1248px] flex-col items-center gap-3 text-center tablet:gap-5">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <div className="mx-auto flex max-w-[1664px] flex-col gap-8 desktop-sm:flex-row">
        {offeringCard.map((card) => (
          <OfferingCard key={card.id} {...card} />
        ))}
      </div>
      <DynamicHeightButton
        normalSize="xl"
        shape="pill"
        variant="primary"
        mobileScreenSize="md"
      >
        <Link href={ctaButtonUrl ?? ABSOLUTE_ROUTES.DOCS}>{ctaButtonText}</Link>
      </DynamicHeightButton>
    </div>
  );
};
