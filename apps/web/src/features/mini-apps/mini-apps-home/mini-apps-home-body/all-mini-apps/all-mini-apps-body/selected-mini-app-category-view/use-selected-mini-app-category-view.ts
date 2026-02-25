import { DOM_ELEMENT_IDS } from '@repo/constants/dom';

import { useLayoutEffect, useRef } from 'react';
import { useGetFlatInfiniteMiniAppCategories } from '@/hooks/mini-apps/use-get-flat-infinite-mini-app-categories';
import { useGetMiniAppsSuspenseInfiniteQuery } from '@/hooks/mini-apps/use-get-mini-apps-infinite-query';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';

export const useSelectedMiniAppCategoryView = (miniAppCategoryId: number) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const appCategories = useGetFlatInfiniteMiniAppCategories();
  const selectedMiniAppCategory = appCategories.find(
    (category) => category.id === miniAppCategoryId
  );

  const {
    data: miniApps,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useGetMiniAppsSuspenseInfiniteQuery(miniAppCategoryId);

  // TODO refactor this to use the scroll container ref
  useLayoutEffect(() => {
    const scrollElement = document.getElementById(
      DOM_ELEMENT_IDS.APP_LAYOUT
    ) as HTMLDivElement | null;

    scrollContainerRef.current = scrollElement;
  }, [scrollContainerRef]);

  useInfiniteScroll({
    scrollContainerRef,
    threshold: 0.8,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  });

  return {
    miniApps,
    isFetchingNextPage,
    scrollContainerRef,
    miniAppLabel: selectedMiniAppCategory?.label,
  };
};
