import type { FC } from 'react';

import type { ImageCreationSection as ImageCreationSectionType } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ImageGenerationSectionCarousel } from './image-creation-section-carousel';

export const ImageCreationSection: FC<ImageCreationSectionType> = ({
  title,
  subtitle,
  imageGenerationCards,
  ctaButtonText,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-6 tablet:gap-12 tablet:py-12 desktop-sm:gap-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <ImageGenerationSectionCarousel
        imageGenerationCards={imageGenerationCards}
        ctaButtonText={ctaButtonText}
      />
    </div>
  );
};
