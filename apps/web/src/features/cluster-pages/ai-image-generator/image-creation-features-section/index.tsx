import type { FC } from 'react';

import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { FeaturesList } from './features-list';

export const ImageCreationFeaturesSection: FC<FeaturesSection> = ({
  features,
  subtitle,
  title,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-10 px-4 pt-8 pb-0 tablet:px-8 tablet:pt-12 desktop-sm:gap-16 desktop-sm:px-16 desktop-sm:pt-20 desktop:px-[120px]">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center justify-center gap-3 text-center desktop-sm:gap-4">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-label-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <FeaturesList features={features} />
    </div>
  );
};
