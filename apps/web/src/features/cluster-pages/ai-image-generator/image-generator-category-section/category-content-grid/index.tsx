import type { FC } from 'react';
import type { ImageGeneratorCategoryCard } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';

import Link from 'next/link';

import { CategoryGridItem } from './category-grid-item';

interface CategoryContentGridProps {
  imageGenerationCards: ImageGeneratorCategoryCard[];
  ctaButtonText: string;
  ctaButtonUrl: string;
}

export const CategoryContentGrid: FC<CategoryContentGridProps> = ({
  imageGenerationCards,
  ctaButtonText,
  ctaButtonUrl,
}) => {
  return (
    <div className="mx-auto flex w-full max-w-[1408px] flex-col items-center justify-center gap-8 desktop-sm:gap-16">
      <div className="grid w-full grid-cols-2 gap-2 tablet:grid-cols-5 tablet:gap-3">
        {imageGenerationCards.map((card) => (
          <CategoryGridItem
            key={card.id}
            imageUrl={card.categoryBgImage.url}
            imageGenerationCategory={card.category}
          />
        ))}
      </div>
      <Button variant="primary" size="xl" shape="pill" asChild>
        <Link href={ctaButtonUrl}>{ctaButtonText}</Link>
      </Button>
    </div>
  );
};
