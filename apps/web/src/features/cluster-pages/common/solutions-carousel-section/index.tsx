'use client';

import type { FC } from 'react';
import type { SolutionsSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import Link from 'next/link';

import { SolutionsCarousel } from './solutions-carousel';
import { extendCarouselSolutions } from './solutions-section.utils';

interface SolutionsCarouselSectionProps extends SolutionsSection {
  isAiToolsPage?: boolean;
}

export const SolutionsCarouselSection: FC<SolutionsCarouselSectionProps> = ({
  buttonText,
  solutions,
  isAiToolsPage = false,
}) => {
  const { carouselSolutions } = extendCarouselSolutions({
    solutions,
  });

  return (
    <div className="flex w-full flex-col items-center justify-center gap-8 px-0 py-20 tablet:px-10 laptop:gap-16 laptop:p-20 desktop:p-32">
      <div
        className="flex w-full flex-col items-center justify-center gap-2 tablet:w-[688px] laptop:w-[768px] desktop-sm:w-[1024px] desktop:w-[1184px]"
        id="solutions"
      >
        <div
          className={cn('font-bold text-secondary', {
            'text-heading-sm tablet:text-heading-2xl': isAiToolsPage,
            'text-heading-md laptop:text-heading-2xl': !isAiToolsPage,
          })}
        >
          Solutions for{' '}
          {carouselSolutions.map((cs, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <h2 key={index} className="sr-only">
              Solutions for
              <span className="sr-only">{cs.title}</span>
            </h2>
          ))}
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="absolute top-0 left-0 z-10 size-10 bg-linear-to-r from-white to-transparent tablet:w-[100px] laptop:h-[60px]" />
          <div className="absolute top-0 right-0 z-10 h-[40px] w-[40px] bg-linear-to-l from-white to-transparent tablet:w-[100px] laptop:h-[60px]" />
          <SolutionsCarousel
            solutions={carouselSolutions}
            isAiToolsPage={isAiToolsPage}
          />
        </div>
      </div>
      <Link
        href={ABSOLUTE_ROUTES.ROOT}
        className="flex items-center gap-1 text-fixed"
        prefetch
      >
        <Button variant="primary" size="lg" className="rounded-xl px-[34px]">
          {buttonText}
        </Button>
      </Link>
    </div>
  );
};
