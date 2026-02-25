import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useQueryState } from 'nuqs';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useGetAllFeed } from '@/hooks/use-image-gen-feed';

import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import { useInspirationVirtualizer } from './image-gen-inspirations-grid/use-inspiration-virtualizer';

export const MAX_LOADER_PRESETS = 8;

export const useImageGenInspirations = () => {
  const [selectedCategory, setSelectedCategory] = useState('featured');
  const [pendingScrollToGrid, setPendingScrollToGrid] = useState(false);
  const presets = useRemoteConfigStoreContext((state) => state.imageGenPresets);
  const { feed, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGetAllFeed({ category: selectedCategory });

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inspirationBodyRef = useRef<HTMLDivElement | null>(null);
  const virtualizedContainerRef = useRef<HTMLDivElement | null>(null);

  const { virtualItems, virtualizer } = useInspirationVirtualizer({
    data: feed ?? [],
    cols: 4,
  });
  const [category, setCategory] = useQueryState('category');

  // TODO refactor this to use the scroll container ref
  useLayoutEffect(() => {
    const scrollElement = document.getElementById(
      DOM_ELEMENT_IDS.APP_LAYOUT
    ) as HTMLDivElement | null;

    scrollContainerRef.current = scrollElement;
  }, [scrollContainerRef]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setPendingScrollToGrid(true);
  };

  useInfiniteScroll({
    scrollContainerRef,
    threshold: 0.8,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  });

  useEffect(() => {
    if (category) {
      setSelectedCategory(category);
      setCategory(null);
      setPendingScrollToGrid(true);
    }
  }, [category, setCategory]);

  useEffect(() => {
    if (pendingScrollToGrid && !isLoading && feed) {
      virtualizer.scrollToOffset(700, { behavior: 'smooth' });
      setPendingScrollToGrid(false);
    }
  }, [pendingScrollToGrid, isLoading, feed, virtualizer]);

  return {
    filteredFeed: feed,
    categories: ['featured', ...presets.map((preset) => preset.label)],
    inspirationBodyRef,
    selectedCategory,
    handleSelectCategory,
    scrollContainerRef,
    virtualizedContainerRef,
    isLoading,
    virtualItems,
    virtualizer,
  };
};
