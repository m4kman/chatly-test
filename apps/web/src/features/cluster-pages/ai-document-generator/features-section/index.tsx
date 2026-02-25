'use client';

import type { FC } from 'react';

import type { FeaturesSection as FeaturesSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import { FeatureItem } from './feature-item';

export const FeaturesSection: FC<FeaturesSectionProps> = ({
  title,
  subtitle,
  features,
}) => {
  return (
    <div className="px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1664px] flex-col items-start gap-8 tablet:gap-12 desktop-sm:gap-16">
        <div className="flex max-w-[865px] flex-col gap-5">
          <h2 className="text-heading-sm font-semibold tablet:text-heading-xl desktop-sm:text-display-xs">
            {title}
          </h2>
          <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-heading-xs">
            {subtitle}
          </p>
        </div>
        {features.map((feature, index) => (
          <FeatureItem key={feature.id} index={index} {...feature} />
        ))}
      </div>
    </div>
  );
};
