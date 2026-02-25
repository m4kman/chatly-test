import type { UseDocsTemplatesParams } from './use-docs-templates.types';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import {
  getDocsTemplates,
  getDocsTemplatesCategories,
} from '@/services/strapi-services/docs-template-service';
import { UseDocsTemplatesSource } from './use-docs-templates.types';

export const useDocsTemplatesCategories = () => {
  const {
    data: docsTemplatesCategories,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['docs-templates-categories'],
    queryFn: getDocsTemplatesCategories,
  });

  return {
    docsTemplatesCategories,
    isLoading,
    isError,
  };
};

export const useDocsTemplates = ({
  category,
  pageSize,
  initialData,
  source = UseDocsTemplatesSource.DASHBOARD,
}: UseDocsTemplatesParams) => {
  const defaultPageSize = 50;
  const queryPageSize = pageSize ?? defaultPageSize;

  const cleanCategory =
    category === 'featured' || category === 'All' || category === 'Most Used'
      ? undefined
      : category.split(' ')[0];

  const {
    data: docsTemplates,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: [category, source],
    queryFn: ({ pageParam = 1 }) =>
      getDocsTemplates({
        page: pageParam,
        pageSize: queryPageSize,
        category: cleanCategory,
      }),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < queryPageSize) {
        return undefined;
      }
      return pages.length + 1;
    },
    placeholderData: (previousData) => previousData,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 1000 * 60 * 5,
    initialPageParam: 1,
    initialData: initialData ?? undefined,
  });

  return {
    docsTemplates: docsTemplates?.pages.flat(),
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  };
};
