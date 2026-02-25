import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import {
  getAllFeed,
  getFeedCategories,
} from '@/services/strapi-services/feed-service';

export const IMAGE_GEN_FEED_QUERY_KEY = 'image-gen-feed';
export const IMAGE_GEN_FEED_CATEGORIES_QUERY_KEY = 'image-gen-feed-categories';

export const useGetAllFeed = ({ category }: { category: string }) => {
  const pageSize = 50;

  // Remove special characters and lowercase the category
  const cleanCategory =
    category === 'featured' ? undefined : category.split(' ')[0];

  const {
    data: feed,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [IMAGE_GEN_FEED_QUERY_KEY, cleanCategory],
    queryFn: ({ pageParam = 1 }) =>
      getAllFeed({ page: pageParam, pageSize, category: cleanCategory }),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < pageSize) {
        return undefined;
      }
      return pages.length + 1;
    },
    initialPageParam: 1,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 1000 * 60 * 5,
  });

  return {
    feed: feed?.pages.flat(),
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};

export const useGetFeedCategories = () => {
  const { data: feedCategories, isLoading } = useQuery({
    queryKey: [IMAGE_GEN_FEED_CATEGORIES_QUERY_KEY],
    queryFn: getFeedCategories,
  });

  return {
    feedCategories,
    isLoading,
  };
};
