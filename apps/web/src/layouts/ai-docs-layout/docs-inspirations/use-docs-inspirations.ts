import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useQueryState } from 'nuqs';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useDocsTemplates } from '@/hooks/use-docs-templates';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';

import { useSidebarLayout } from '@/layouts/sidebar-layout/use-sidebar-layout';
import { useDocsInspirationVirtualizer } from './docs-inspirations-grid/use-docs-inspiration-virtualizer';

export const MAX_LOADER_PRESETS = 8;

export const useDocsInspirations = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pendingScrollToGrid, setPendingScrollToGrid] = useState(false);
  const {
    docsTemplates,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useDocsTemplates({ category: selectedCategory });
  const docsTemplateCategories = useRemoteConfigStoreContext(
    (state) => state.docsTemplateCategories
  );

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inspirationBodyRef = useRef<HTMLDivElement | null>(null);
  const virtualizedContainerRef = useRef<HTMLDivElement>(null);

  const { virtualItems, virtualizer } = useDocsInspirationVirtualizer({
    data: docsTemplates ?? [],
    cols: 4,
    selectedCategory,
  });
  const [category, setCategory] = useQueryState('category');

  const { isBannerVisible } = useSidebarLayout();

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

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.AI_DOCS_INSPIRATION_USED,
      cat
    );
  };

  useInfiniteScroll({
    scrollContainerRef,
    threshold: 0.8,
    hasNextPage: hasNextPage ?? false,
    isFetchingNextPage: isFetchingNextPage ?? false,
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
    if (pendingScrollToGrid && !isLoading && docsTemplates) {
      virtualizer.scrollToOffset(390, { behavior: 'smooth' });
      setPendingScrollToGrid(false);
    }
  }, [pendingScrollToGrid, isLoading, docsTemplates, virtualizer]);

  return {
    filteredTemplates: docsTemplates,
    categories: ['All', ...(docsTemplateCategories ?? [])],
    inspirationBodyRef,
    selectedCategory,
    handleSelectCategory,
    scrollContainerRef,
    virtualizedContainerRef,
    isLoading,
    virtualItems,
    virtualizer,
    isBannerVisible,
  };
};
