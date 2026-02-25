import type { FC } from 'react';
import type { FeaturedModelsBanner as FeaturedModelsBannerProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import Link from 'next/link';

import { DynamicHeightButton } from '../../common/dynamic-height-button';

import { FeaturedModelsCardsGrid } from './featured-models-cards-grid';

export const FeaturedModelsBanner: FC<FeaturedModelsBannerProps> = ({
  title,
  subtitle,
  bannerCards,
  extraModelsCount,
  extraModelsLabel,
  bannerCtaText,
  bannerCtaUrl,
}) => {
  return (
    <div className="bg-surface-inverse px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center justify-between gap-8 tablet:gap-10 desktop-sm:flex-row desktop-sm:gap-12">
        <div className="flex max-w-[680px] flex-col items-start gap-8 tablet:gap-10">
          <div className="flex flex-col items-start gap-3 tablet:gap-4 desktop-sm:gap-5">
            <h2 className="text-heading-sm font-semibold text-inverse tablet:text-heading-lg desktop-sm:text-display-xs">
              {title}
            </h2>
            <p className="text-body-xs text-secondary-inverse tablet:text-body-sm desktop-sm:text-heading-xs">
              {subtitle}
            </p>
          </div>
          <DynamicHeightButton
            normalSize="xl"
            mobileScreenSize="md"
            shape="pill"
            variant="tertiary"
          >
            <Link href={bannerCtaUrl}>{bannerCtaText}</Link>
          </DynamicHeightButton>
        </div>
        <FeaturedModelsCardsGrid
          bannerCards={bannerCards}
          extraModelsCount={extraModelsCount}
          extraModelsLabel={extraModelsLabel}
        />
      </div>
    </div>
  );
};
