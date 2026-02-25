import { useSuspenseInfiniteQuery } from '@tanstack/react-query';

import { getMiniApps } from '@/services/strapi-services/mini-apps';

export const useGetMiniAppsSuspenseInfiniteQuery = (categoryId: number) => {
  return useSuspenseInfiniteQuery({
    queryKey: ['mini-apps', categoryId],
    queryFn: async ({ pageParam }) => {
      const response = await getMiniApps({
        page: pageParam,
        pageSize: 50,
        categoryId,
      });
      return response;
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.meta.pagination.page < lastPage.meta.pagination.pageCount)
        return lastPage.meta.pagination.page + 1;
      return undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 60, // 1 hour
    select: (data) => data.pages.flatMap((page) => page.data),
  });
};

export const useGetMiniAppsInfiniteQuery = ({
  categoryId,
  pageSize,
}: {
  categoryId: number;
  pageSize: number;
}) => {
  return useSuspenseInfiniteQuery({
    queryKey: ['related-mini-apps', categoryId],
    queryFn: async ({ pageParam }) => {
      const response = await getMiniApps({
        page: pageParam,
        pageSize,
        categoryId,
      });
      return response;
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.meta.pagination.page < lastPage.meta.pagination.pageCount)
        return lastPage.meta.pagination.page + 1;
      return undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 60, // 1 hour
    select: (data) => data.pages.flatMap((page) => page.data),
  });
};
