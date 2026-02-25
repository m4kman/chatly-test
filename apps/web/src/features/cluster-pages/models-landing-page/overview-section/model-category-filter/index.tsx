import type { FC } from 'react';
import { DropdownMenu } from '@repo/ui/dropdown-menu';

import { ModelCategoryFilterContent } from './model-category-filter-content';
import { ModelCategoryFilterTrigger } from './model-category-filter-trigger';

interface ModelCategoryFilterProps {
  modelFilters: string[];
  isModelCategoryFilterOpen: boolean;
  setIsModelCategoryFilterOpen: (isOpen: boolean) => void;
  selectedModelProvider: string | null;
  setSelectedModelProvider: (provider: string | null) => void;
}

export const ModelCategoryFilter: FC<ModelCategoryFilterProps> = ({
  modelFilters,
  isModelCategoryFilterOpen,
  setIsModelCategoryFilterOpen,
  selectedModelProvider,
  setSelectedModelProvider,
}) => {
  return (
    <DropdownMenu
      open={isModelCategoryFilterOpen}
      onOpenChange={setIsModelCategoryFilterOpen}
    >
      <ModelCategoryFilterTrigger activeModel={selectedModelProvider} />
      <ModelCategoryFilterContent
        modelFilters={modelFilters}
        selectedModelProvider={selectedModelProvider}
        setSelectedModelProvider={setSelectedModelProvider}
      />
    </DropdownMenu>
  );
};
