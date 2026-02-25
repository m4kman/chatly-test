'use client';

import type { FC, RefObject } from 'react';
import { Skeleton } from '@repo/ui/skeleton';
import { useMemo } from 'react';

import { Masonry } from '@/components/masonry';
import { useMasonryPositions } from '@/hooks/use-masonry-positions';

import { useDocsInspirationsGrid } from './use-docs-inspirations-grid';

interface DocsInspirationsGridSkeletonProps {
  virtualizedContainerRef: RefObject<HTMLDivElement | null>;
}

const MOCK_ASPECT_RATIOS = ['4:3', '16:9'];
const SKELETON_COUNT = 20;

export const DocsInspirationsGridSkeleton: FC<
  DocsInspirationsGridSkeletonProps
> = ({ virtualizedContainerRef }) => {
  const { cols } = useDocsInspirationsGrid();

  const mockItems = useMemo(() => {
    const items = Array.from({ length: SKELETON_COUNT }).map((_, index) => ({
      aspectRatio: MOCK_ASPECT_RATIOS[index % MOCK_ASPECT_RATIOS.length],
      id: `skeleton-${index}`,
    }));

    return items;
  }, []);

  const { getTotalHeight, getItemPosition } = useMasonryPositions({
    items: mockItems,
    virtualizedContainerRef,
    lanes: cols,
    gap: 16,
  });

  return (
    <Masonry
      virtualizedContainerRef={virtualizedContainerRef}
      style={{
        height: getTotalHeight(),
        minHeight: '100dvh',
      }}
    >
      {mockItems.map((item, index) => {
        const position = getItemPosition(index);
        if (!position) return null;

        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              ...position,
            }}
          >
            <div className="flex size-full flex-col gap-2 rounded-2xl">
              <div className="relative w-full grow overflow-hidden rounded-[8px]">
                <Skeleton className="size-full bg-fill-secondary" />
              </div>
            </div>
          </div>
        );
      })}
    </Masonry>
  );
};
