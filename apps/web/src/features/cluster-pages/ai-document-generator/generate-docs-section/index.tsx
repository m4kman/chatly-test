import type { FC } from 'react';

import type { FeaturesSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { GenerateDocsFeatures } from './generate-docs-features';
import { GenerateDocsHeader } from './generate-docs-header';

export const GenerateDocsSection: FC<FeaturesSection> = ({
  title,
  subtitle,
  features,
}) => {
  return (
    <div className="px-4 py-8 tablet:px-8 tablet:py-12 desktop-sm:p-24 xl:px-32">
      <div className="mx-auto flex max-w-[1664px] flex-col gap-8 tablet:gap-12 desktop-sm:flex-row desktop-sm:gap-16">
        <GenerateDocsHeader title={title} subtitle={subtitle} />
        <GenerateDocsFeatures features={features} />
      </div>
    </div>
  );
};
