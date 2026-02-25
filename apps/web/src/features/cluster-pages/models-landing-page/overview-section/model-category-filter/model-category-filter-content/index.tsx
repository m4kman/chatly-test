import type { FC } from 'react';
import { DropdownMenuContent } from '@repo/ui/dropdown-menu';
import { ScrollArea, ScrollBar } from '@repo/ui/scroll-area';

import { ModelCategoryFilterItem } from './model-category-filter-item';

interface ModelCategoryFilterContentProps {
  modelFilters: string[];
  selectedModelProvider: string | null;
  setSelectedModelProvider: (category: string | null) => void;
}

export const ModelCategoryFilterContent: FC<
  ModelCategoryFilterContentProps
> = ({ modelFilters, selectedModelProvider, setSelectedModelProvider }) => {
  return (
    <DropdownMenuContent
      data-lenis-prevent
      sideOffset={12}
      className="w-(--radix-dropdown-menu-trigger-width) rounded-2xl py-2 ps-2 pr-0"
    >
      <ScrollArea
        className="flex max-h-[250px] w-full flex-col gap-0.5 pr-2"
        scrollHideDelay={0}
        type="hover"
      >
        <ModelCategoryFilterItem
          filterLabel="All"
          onSelectItem={() => setSelectedModelProvider(null)}
          selectedValue={selectedModelProvider}
        />

        {modelFilters.map((filter, index) => (
          <ModelCategoryFilterItem
            key={filter + index.toString()}
            onSelectItem={() => setSelectedModelProvider(filter)}
            filterLabel={filter}
            selectedValue={selectedModelProvider}
          />
        ))}
        <ScrollBar orientation="vertical" className="w-1" />
      </ScrollArea>
    </DropdownMenuContent>
  );
};
