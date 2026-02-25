import type { ModelCardsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { useMemo, useState } from 'react';

const MODELS_PER_PAGE = 6;

export const useModelsOverview = (modelCardsSection: ModelCardsSection[]) => {
  const [isModelCategoryFilterOpen, setIsModelCategoryFilterOpen] =
    useState(false);
  const [selectedModelProvider, setSelectedModelProvider] = useState<
    string | null
  >(null);

  const [expandedSections, setExpandedSections] = useState<
    Record<number, boolean>
  >({});

  const filteredModelsByCategory = useMemo(() => {
    return modelCardsSection.map((section) => {
      const filteredCards = selectedModelProvider
        ? section.modelCards.filter(
            (card) =>
              card.modelProvider.toLowerCase() ===
              selectedModelProvider.toLowerCase()
          )
        : section.modelCards;

      const isExpanded = expandedSections[section.id] ?? false;
      const displayedCards = isExpanded
        ? filteredCards
        : filteredCards.slice(0, MODELS_PER_PAGE);

      return {
        ...section,
        modelCards: displayedCards,
      };
    });
  }, [modelCardsSection, selectedModelProvider, expandedSections]);

  const showLoadMoreButtonBySection = useMemo(() => {
    return modelCardsSection.reduce<Record<number, boolean>>((acc, section) => {
      const filteredCards = selectedModelProvider
        ? section.modelCards.filter(
            (card) =>
              card.modelProvider.toLowerCase() ===
              selectedModelProvider.toLowerCase()
          )
        : section.modelCards;

      const isExpanded = expandedSections[section.id] ?? false;
      acc[section.id] = !isExpanded && filteredCards.length > MODELS_PER_PAGE;

      return acc;
    }, {});
  }, [modelCardsSection, selectedModelProvider, expandedSections]);

  // Create an array of filters based on the providers from the modelCards
  const modelProviders = useMemo(() => {
    const providers = modelCardsSection.map((section) =>
      section.modelCards.map((card) => card.modelProvider)
    );
    return Array.from(new Set(providers.flat()));
  }, [modelCardsSection]);

  const handleLoadMore = (sectionId: number) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: true,
    }));
  };

  return {
    isModelCategoryFilterOpen,
    setIsModelCategoryFilterOpen,
    selectedModelProvider,
    setSelectedModelProvider,
    filteredModelsByCategory,
    showLoadMoreButtonBySection,
    handleLoadMore,
    modelProviders,
  };
};
