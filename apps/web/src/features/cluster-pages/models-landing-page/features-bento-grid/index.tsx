import type { FC } from 'react';

import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { FeatureItem } from './feature-item';

export const FeaturesBentoGrid: FC<FeaturesSection> = ({
  title,
  subtitle,
  features,
}) => {
  return (
    <div className="px-4 py-8 tablet:px-10 tablet:py-16 laptop:px-14 laptop:py-20 desktop-sm:px-36">
      <div className="mx-auto flex max-w-[1202px] flex-col items-center gap-10 laptop:gap-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-heading-md font-semibold text-primary tablet:text-heading-lg laptop:text-display-xs">
            {title}
          </h2>
          <p className="text-label-md text-secondary laptop:text-heading-xs">
            {subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-7 desktop-sm:grid-cols-2">
          {features.map((feature, index) => (
            <FeatureItem
              key={feature.id}
              index={index}
              title={feature.title}
              subtitle={feature.subtitle}
              image={feature.image.url}
              badgeText={feature.badgeText}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
