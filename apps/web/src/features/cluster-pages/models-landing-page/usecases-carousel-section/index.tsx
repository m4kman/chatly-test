'use client';

import type { FC } from 'react';

import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';

import { UsecasesCarousel } from './usecases-carousel';

interface UsecaseCarouselSectionProps {
  title: string;
  subtitle: string;
  usecases: ModelUsecase[];
  shouldUseImages: boolean;
}

export const UsecasesCarouselSection: FC<UsecaseCarouselSectionProps> = ({
  title,
  subtitle,
  usecases,
  shouldUseImages,
}) => {
  return (
    <div className="bg-surface-brand px-4 py-8 tablet:px-8 tablet:py-16 laptop:px-[120px] laptop:py-20 desktop-sm:px-8 desktop-sm:py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-9 desktop-sm:gap-7 desktop:gap-8">
        <div className="flex max-w-4xl flex-col items-center gap-4 text-center">
          <h2 className="text-heading-md font-semibold text-primary tablet:text-heading-lg laptop:text-display-xs">
            {title}
          </h2>
          <p className="text-label-md text-secondary laptop:text-body-lg desktop-sm:max-w-lg">
            {subtitle}
          </p>
        </div>
        <UsecasesCarousel
          usecases={usecases}
          shouldUseImages={shouldUseImages}
        />
      </div>
    </div>
  );
};
