'use client';

import type { FC } from 'react';

import type { ModelsOverviewSection as ModelsOverviewSectionProps } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ModelCategoryFilter } from './model-category-filter';
import { ModelCategorySection } from './model-category-section';
import { useModelsOverview } from './use-models-overview';

export const OverviewSection: FC<ModelsOverviewSectionProps> = ({
  title,
  subtitle,
  modelCardsSection,
}) => {
  const {
    isModelCategoryFilterOpen,
    setIsModelCategoryFilterOpen,
    selectedModelProvider,
    setSelectedModelProvider,
    filteredModelsByCategory,
    handleLoadMore,
    showLoadMoreButtonBySection,
    modelProviders,
  } = useModelsOverview(modelCardsSection);

  return (
    <div className="px-4 py-8 tablet:px-8 tablet:py-20 laptop:p-20 desktop-sm:px-36">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 tablet:gap-12">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-heading-md font-semibold text-primary tablet:text-heading-lg laptop:text-display-xs">
              {title}
            </h2>
            <p className="text-label-md text-secondary laptop:text-heading-xs">
              {subtitle}
            </p>
          </div>
          <ModelCategoryFilter
            modelFilters={modelProviders}
            isModelCategoryFilterOpen={isModelCategoryFilterOpen}
            setIsModelCategoryFilterOpen={setIsModelCategoryFilterOpen}
            selectedModelProvider={selectedModelProvider}
            setSelectedModelProvider={setSelectedModelProvider}
          />
        </div>
        {filteredModelsByCategory.length > 0 &&
          filteredModelsByCategory.map((card) => (
            <ModelCategorySection
              key={card.id}
              {...card}
              handleLoadMore={() => handleLoadMore(card.id)}
              showLoadMoreButton={showLoadMoreButtonBySection[card.id] ?? false}
              selectedModelProvider={selectedModelProvider ?? ''}
            />
          ))}
      </div>
    </div>
  );
};
