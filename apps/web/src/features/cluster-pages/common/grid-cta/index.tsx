import type { FC } from 'react';
import type { GridSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { cn } from '@repo/ui/cn';

import { GridItem } from './grid-item';

interface GridCTAProps extends GridSection {
  isBgTransparent?: boolean;
}

export const GridCTA: FC<GridCTAProps> = async ({
  gridItems,
  isBgTransparent,
}) => {
  return (
    <div
      id="solutions"
      className={cn(
        'dekstop:p-32 flex flex-col items-center justify-center gap-[84px] px-4 py-20 tablet:gap-[120px] tablet:px-10 laptop:gap-40 laptop:px-20 laptop:py-[120px] desktop:gap-[220px]',
        { 'bg-linear-to-r from-[#E0EAF5B2] to-[#F5EBE0B2]': !isBgTransparent }
      )}
    >
      {gridItems?.map((gridItem, index) => (
        <GridItem
          key={gridItem.title}
          title={gridItem.title}
          description={gridItem.description}
          buttonText={gridItem.button}
          buttonUrl={gridItem.buttonUrl}
          media={gridItem.media.url}
          reverse={index % 2 !== 0}
          icons={gridItem.icons?.map((icon) => icon.url)}
        />
      ))}
    </div>
  );
};
