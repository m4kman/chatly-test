import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';

interface UseInfiniteScrollParams {
  scrollContainerRef: RefObject<HTMLElement | null>;
  threshold?: number;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
}

export const useInfiniteScroll = ({
  scrollContainerRef,
  threshold = 0.75,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: UseInfiniteScrollParams) => {
  const isFetchingNextPageRef = useRef(isFetchingNextPage);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    isFetchingNextPageRef.current = isFetchingNextPage;
    if (!scrollContainer) return () => {};

    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } = scrollContainer;

      if (
        scrollTop + clientHeight >= scrollHeight * threshold &&
        hasNextPage &&
        !isFetchingNextPageRef.current
      ) {
        isFetchingNextPageRef.current = true;
        fetchNextPage();
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [
    scrollContainerRef,
    threshold,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  ]);
};
