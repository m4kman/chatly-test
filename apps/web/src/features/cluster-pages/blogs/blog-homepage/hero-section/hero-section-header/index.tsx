import type { FC } from 'react';

import type { BlogsHomepageHeroSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Chip } from '@/components/chip';

interface HeroSectionHeaderProps extends BlogsHomepageHeroSection {
  isNews?: boolean;
}

export const HeroSectionHeader: FC<HeroSectionHeaderProps> = ({
  chipText,
  description,
  isNews,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <Chip.Root
        size="lg"
        className="h-full cursor-default bg-fill text-wrap text-brand hover:bg-fill"
      >
        {chipText}
      </Chip.Root>
      <div className="flex flex-col items-center justify-start gap-3">
        <h1 className="text-heading-lg font-bold tablet:text-heading-2xl laptop:text-heading-xl">
          The Chatly{' '}
          <span className="text-brand">{isNews ? 'News' : 'Blog'}</span>
        </h1>
        <p className="w-full text-center text-body-md text-secondary tablet:w-[598px] laptop:w-[734px] laptop:text-heading-xs">
          {description}
        </p>
      </div>
    </div>
  );
};
