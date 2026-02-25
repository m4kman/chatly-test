'use client';

import type { RefObject } from 'react';
import { calculateItemDimensions, findShortestLane } from '@repo/utils/masonry';
import { useCallback, useMemo } from 'react';
import { useResizeObserver } from 'usehooks-ts';

interface MasonryItemPosition {
  width: number;
  height: number;
  top: number;
  left: number;
}

interface MasonryLayout {
  positions: MasonryItemPosition[];
  totalHeight: number;
  laneHeights: number[];
}

const GAP = 4;
const DEFAULT_ASPECT_RATIO = '1:1';

interface UseMasonryPositionsProps<T extends { aspectRatio?: string }> {
  items: T[];
  virtualizedContainerRef: RefObject<HTMLDivElement | null>;
  lanes: number;
  gap?: number;
}

export const useMasonryPositions = <T extends { aspectRatio?: string }>({
  items,
  virtualizedContainerRef,
  lanes,
  gap = GAP,
}: UseMasonryPositionsProps<T>) => {
  const { width: containerWidth } = useResizeObserver({
    ref: virtualizedContainerRef as RefObject<HTMLDivElement>,
  });

  const masonryLayout = useMemo((): MasonryLayout => {
    if (!containerWidth || items.length === 0) {
      return {
        positions: [],
        totalHeight: 0,
        laneHeights: Array.from<number>({ length: lanes }).fill(0),
      };
    }

    // Calculate item width
    const availableWidth = containerWidth - gap * (lanes - 1);
    const itemWidth = availableWidth / lanes;

    const positions: MasonryItemPosition[] = [];
    const laneHeights = Array.from<number>({ length: lanes }).fill(0);
    // Process each inspiration item
    items.forEach((item) => {
      const aspectRatio = item.aspectRatio ?? DEFAULT_ASPECT_RATIO;

      const { width, height } = calculateItemDimensions(itemWidth, aspectRatio);

      // Find shortest lane
      const shortestLaneIndex = findShortestLane(laneHeights);

      // Calculate position
      const left = shortestLaneIndex * (itemWidth + gap);
      const top = laneHeights[shortestLaneIndex];

      positions.push({ width, height, left, top });

      // Update lane height
      laneHeights[shortestLaneIndex] += height + gap;
    });

    return {
      positions,
      totalHeight: Math.max(...laneHeights),
      laneHeights,
    };
  }, [containerWidth, lanes, items, gap]);

  // Memoized getter functions
  const getItemPosition = useCallback(
    (index: number): MasonryItemPosition | null =>
      masonryLayout.positions[index] ?? null,
    [masonryLayout.positions]
  );

  const getTotalHeight = useCallback(
    (): number => masonryLayout.totalHeight,
    [masonryLayout.totalHeight]
  );

  return useMemo(
    () => ({
      getItemPosition,
      getTotalHeight,
    }),
    [getItemPosition, getTotalHeight]
  );
};
