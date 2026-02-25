'use client';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

import { DocsInspirationsGrid } from './docs-inspirations-grid';
import { DocsInspirationsGridSkeleton } from './docs-inspirations-grid/docs-inspirations-grid-skeleton';
import { useDocsInspirations } from './use-docs-inspirations';

export const DocsInspirations: FC = () => {
  const {
    filteredTemplates,
    categories,
    selectedCategory,
    handleSelectCategory,
    isLoading,
    inspirationBodyRef,
    virtualizedContainerRef,
    virtualItems,
    isBannerVisible,
  } = useDocsInspirations();

  return (
    <div
      className={cn('flex w-full flex-col items-start justify-between', {
        'size-full': isLoading,
      })}
      ref={inspirationBodyRef}
    >
      <h2 className="text-body-md font-medium text-primary tablet:text-body-lg">
        Created by Chatly
      </h2>
      <Tabs
        value={selectedCategory}
        onValueChange={handleSelectCategory}
        className={cn(
          'sticky top-(--navbar-height) z-400 w-full bg-primary py-4 shadow-none',
          {
            'top-[calc(var(--navbar-height)+var(--global-banner-height))]':
              isBannerVisible,
          }
        )}
      >
        <TabsList className="gap-3 border-none px-0">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              // TODO: Fix detached tab component here once variants are created
              className="h-8 rounded-full px-4 py-1.5 text-label-md font-medium text-secondary capitalize hover:bg-fill-secondary hover:text-primary data-[state=active]:bg-fill-secondary data-[state=active]:text-primary"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {!isLoading && filteredTemplates && filteredTemplates?.length > 0 && (
        <DocsInspirationsGrid
          selectedCategory={selectedCategory}
          data={filteredTemplates}
          virtualItems={virtualItems}
          virtualizedContainerRef={virtualizedContainerRef}
        />
      )}
      {(isLoading || filteredTemplates?.length === 0) && (
        <DocsInspirationsGridSkeleton
          virtualizedContainerRef={virtualizedContainerRef}
        />
      )}
    </div>
  );
};
