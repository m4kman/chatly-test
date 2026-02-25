import type { FC } from 'react';

import type { ModelCardsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { LoadMoreButton } from './load-more-button';
import { ModelCategoryCardItem } from './model-category-card-item';

interface ModelCategorySectionProps extends ModelCardsSection {
  handleLoadMore: () => void;
  showLoadMoreButton: boolean;
  selectedModelProvider: string;
}

export const ModelCategorySection: FC<ModelCategorySectionProps> = ({
  modelCategory,
  buttonText,
  modelCards,
  handleLoadMore,
  showLoadMoreButton,
  selectedModelProvider,
}) => {
  return (
    <div className="flex w-full flex-col items-center gap-8 py-4 tablet:py-0 laptop:gap-12">
      <div className="flex w-full flex-col items-center gap-3 tablet:gap-6 laptop:items-start">
        <h3 className="text-heading-md font-semibold text-primary tablet:text-heading-lg">
          {modelCategory}
        </h3>
        <div className="grid flex-1 grid-cols-1 gap-4 laptop:grid-cols-3 laptop:gap-y-7">
          {modelCards.length > 0 ? (
            modelCards.map((card) => (
              <ModelCategoryCardItem key={card.id} {...card} />
            ))
          ) : (
            <span className="text-body-sm text-secondary laptop:col-span-3">
              No {selectedModelProvider} model found. Try choosing other
              providers.
            </span>
          )}
        </div>
      </div>
      {showLoadMoreButton && (
        <LoadMoreButton
          buttonText={buttonText ?? ''}
          handleLoadMore={handleLoadMore}
        />
      )}
    </div>
  );
};
