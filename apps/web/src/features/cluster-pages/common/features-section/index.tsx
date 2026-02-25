import type { FC } from 'react';
import type { FeaturesSection as FeatureSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';

import { FeatureItem } from './feature-item';

interface FeaturesSectionProps extends FeatureSectionType {
  shouldShowBgColor?: boolean;
}

export const FeaturesSection: FC<FeaturesSectionProps> = async ({
  features,
  subtitle,
  title,
  shouldShowBgColor,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-20 tablet:gap-16 tablet:px-10 laptop:p-20 desktop:p-32">
      <div className="flex w-full flex-col items-center gap-2 tablet:w-[688px] tablet:gap-3 laptop:w-[768px] desktop:w-[1184px]">
        <h2 className="text-center text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl">
          {title}
        </h2>
        <p className="text-center text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg">
          {subtitle}
        </p>
      </div>
      <div
        className={cn(
          'flex flex-col items-stretch justify-stretch gap-2 tablet:gap-6 laptop:flex-row laptop:gap-8 desktop:gap-16',
          {
            'gap-4 tablet:gap-4 laptop:gap-6 desktop:gap-6': shouldShowBgColor,
          }
        )}
      >
        {features.map((feature) => (
          <FeatureItem
            key={feature.id}
            title={feature.title}
            description={feature.subtitle}
            image={feature.image.url}
            shouldShowBgColor={shouldShowBgColor}
          />
        ))}
      </div>
    </div>
  );
};
