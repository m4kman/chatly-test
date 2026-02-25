import type { FC } from 'react';

import type { ImageGeneratorCategorySection as ImageGeneratorCategorySectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import { CategoryContentGrid } from './category-content-grid';

export const ImageGeneratorCategorySection: FC<
  ImageGeneratorCategorySectionProps
> = ({
  title,
  subtitle,
  imageGenerationCards,
  ctaButtonText,
  ctaButtonUrl,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-12 tablet:px-8 desktop-sm:gap-16 desktop-sm:p-20 desktop:px-[120px]">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <CategoryContentGrid
        imageGenerationCards={imageGenerationCards}
        ctaButtonText={ctaButtonText}
        ctaButtonUrl={ctaButtonUrl}
      />
    </div>
  );
};
