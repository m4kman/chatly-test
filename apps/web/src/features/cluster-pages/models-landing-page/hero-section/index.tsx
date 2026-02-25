import type { FC } from 'react';

import type { ModelsheroSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ModelCardsCarousel } from './model-cards-carousel';

export const HeroSection: FC<ModelsheroSection> = ({
  title,
  subtitle,
  modelCards,
  modelsCountText,
}: ModelsheroSection) => {
  return (
    <div className="relative mt-(--landing-page-navbar-height-mobile) flex flex-col items-center justify-start gap-8 px-4 py-8 tablet:mt-(--landing-page-navbar-height) tablet:px-10 tablet:py-16 laptop:px-14 laptop:py-[72px] desktop-sm:py-24">
      <div className="mx-auto flex max-w-(--breakpoint-lg) flex-col items-center justify-center gap-5 tablet:gap-12 laptop:gap-[72px] desktop-sm:gap-20">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-center text-heading-lg font-semibold text-primary tablet:text-heading-xl laptop:text-display-xs">
            {title}
          </h1>
          <p className="max-w-[840px] text-center text-body-sm text-secondary laptop:text-body-lg">
            {subtitle}
          </p>
        </div>
        <div className="px-4 py-1.5">
          <p className="animate-gradient-flow bg-[linear-gradient(93deg,#EC4899_0.23%,#FF6767_24.01%,#FF9898_32.09%,#8D91FF_43.98%,#DA4EFF_68.23%,#9D36FF_99.15%,#EC4899_100%)] bg-size-[180%_100%] bg-clip-text text-body-sm font-semibold text-transparent tablet:text-body-md laptop:text-heading-sm">
            {modelsCountText}
          </p>
        </div>
      </div>
      <ModelCardsCarousel modelCards={modelCards} />
    </div>
  );
};
