import type { FC } from 'react';

import type { BannerCard } from '@/types/strapi/blogs';

import { FeaturedModelsCardsGridItem } from './featured-models-cards-grid-item';

interface FeaturedModelsCardsGridProps {
  bannerCards: BannerCard[];
  extraModelsCount?: string;
  extraModelsLabel?: string;
}

export const FeaturedModelsCardsGrid: FC<FeaturedModelsCardsGridProps> = ({
  bannerCards,
  extraModelsCount,
  extraModelsLabel,
}) => {
  return (
    <div className="flex w-fit shrink-0 flex-col items-center tablet:flex-row">
      <div className="grid w-fit grid-cols-2 tablet:grid-cols-3">
        {bannerCards.slice(0, 6).map((card) => (
          <FeaturedModelsCardsGridItem
            key={card.id}
            imageUrl={card.image.url}
            title={card.title}
          />
        ))}
      </div>
      <div className="flex h-[200px] w-full flex-col items-center justify-center gap-2 border border-inverse-hover p-5 select-none tablet:w-[170px]">
        <span className="text-display-xs font-semibold text-inverse">
          {extraModelsCount}
        </span>
        <span className="text-body-md text-inverse">{extraModelsLabel}</span>
      </div>
    </div>
  );
};
