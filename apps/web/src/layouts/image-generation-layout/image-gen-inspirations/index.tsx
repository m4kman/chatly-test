'use client';

import type { FC, RefObject } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

import { useSidebarLayout } from '@/layouts/sidebar-layout/use-sidebar-layout';

import { ImageGenInspirationsGrid } from './image-gen-inspirations-grid';
import {
  MAX_LOADER_PRESETS,
  useImageGenInspirations,
} from './use-image-gen-inspirations';

export const ImageGenInspirations: FC<{
  containerRef: RefObject<HTMLDivElement | null>;
}> = ({ containerRef }) => {
  const {
    filteredFeed,
    categories,
    selectedCategory,
    handleSelectCategory,
    isLoading,
    inspirationBodyRef,
    virtualizedContainerRef,
    virtualItems,
  } = useImageGenInspirations();

  const { isBannerVisible } = useSidebarLayout();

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
            'top-[calc(var(--navbar-height)+var(--global-banner-height-mobile))] tablet:top-[calc(var(--navbar-height)+var(--global-banner-height))]':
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
      {!isLoading && filteredFeed && filteredFeed?.length > 0 && (
        <ImageGenInspirationsGrid
          data={filteredFeed}
          virtualItems={virtualItems}
          virtualizedContainerRef={virtualizedContainerRef}
          containerRef={containerRef}
        />
      )}
      {(isLoading || filteredFeed?.length === 0) && (
        <div className="grid size-full h-dvh grid-cols-2 grid-rows-2 justify-between gap-1 rounded-lg pb-6 laptop:grid-cols-3 desktop:grid-cols-4">
          {Array.from({ length: MAX_LOADER_PRESETS }).map((_, index) => (
            <Skeleton
              // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
              key={`skeleton-${index}`}
              className="size-full animate-pulse bg-surface-secondary"
            />
          ))}
        </div>
      )}
    </div>
  );
};
