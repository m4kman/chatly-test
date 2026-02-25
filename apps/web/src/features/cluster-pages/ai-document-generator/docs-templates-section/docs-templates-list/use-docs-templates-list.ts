import type { DocsTemplate } from '@/types/strapi/docs-template';

import { useState } from 'react';
import { useDocsTemplates } from '@/hooks/use-docs-templates';
import { UseDocsTemplatesSource } from '@/hooks/use-docs-templates/use-docs-templates.types';

const PAGE_SIZE = 6;
const INITIAL_PAGE_NUMBER = 1;
const DEFAULT_CATEGORY = 'Most Used';

interface UseDocsTemplatesListProps {
  categories: string[];
  initialDocsTemplates: DocsTemplate[];
  docTemplateCategoryToShow?: string;
  isCategoryPage: boolean;
}

export const useDocsTemplatesList = ({
  categories,
  initialDocsTemplates,
  docTemplateCategoryToShow,
  isCategoryPage,
}: UseDocsTemplatesListProps) => {
  const [selectedCategory, setSelectedCategory] = useState(
    isCategoryPage && docTemplateCategoryToShow
      ? docTemplateCategoryToShow
      : DEFAULT_CATEGORY
  );

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
  };

  const {
    docsTemplates,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useDocsTemplates({
    category: selectedCategory,
    initialData:
      selectedCategory === DEFAULT_CATEGORY || isCategoryPage
        ? {
            pages: [initialDocsTemplates],
            pageParams: [INITIAL_PAGE_NUMBER],
          }
        : undefined,
    pageSize: PAGE_SIZE,
    source: UseDocsTemplatesSource.LANDING_PAGE,
  });

  return {
    selectedCategory,
    handleSelectCategory,
    templateCategories: [DEFAULT_CATEGORY, ...categories],
    docsTemplates: docsTemplates ?? [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending: isLoading,
  };
};
