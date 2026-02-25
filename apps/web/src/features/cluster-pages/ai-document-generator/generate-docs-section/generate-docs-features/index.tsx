import type { FC } from 'react';

import type { Feature } from '@/types/strapi/cluster-pages/cluster-page-components';

import { GenerateDocsFeatureItem } from './generate-docs-feature-item';

interface GenerateDocsFeaturesProps {
  features: Feature[];
}

export const GenerateDocsFeatures: FC<GenerateDocsFeaturesProps> = ({
  features,
}) => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-8 tablet:gap-12 desktop-sm:gap-16">
      {features.map((feature, index) => (
        <GenerateDocsFeatureItem key={feature.id} index={index} {...feature} />
      ))}
    </div>
  );
};
