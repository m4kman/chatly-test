import type { FC } from 'react';
import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import Link from 'next/link';

import { DynamicHeightButton } from '../../common/dynamic-height-button';

import { UserBasedFeaturesSectionList } from './user-based-features-section-list';

export const UserBasedFeaturesSection: FC<FeaturesSection> = ({
  title,
  subtitle,
  features,
  ctaButtonText,
  ctaButtonUrl,
}) => {
  return (
    <div className="px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-416 flex-col items-start gap-8 tablet:gap-12 desktop-sm:gap-16">
        <div className="flex w-full flex-col gap-3 tablet:gap-5 desktop-sm:max-w-216.25">
          <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
            {title}
          </h2>
          <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
            {subtitle}
          </p>
        </div>
        <UserBasedFeaturesSectionList features={features} />
        {ctaButtonText && ctaButtonUrl && (
          <div className="flex w-full items-center justify-center">
            <DynamicHeightButton
              normalSize="xl"
              shape="pill"
              variant="primary"
              mobileScreenSize="lg"
            >
              <Link href={ctaButtonUrl}>{ctaButtonText}</Link>
            </DynamicHeightButton>
          </div>
        )}
      </div>
    </div>
  );
};
