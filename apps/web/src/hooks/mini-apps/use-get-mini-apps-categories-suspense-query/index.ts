import { useSuspenseQuery } from '@tanstack/react-query';

import { getMiniAppCategories } from '@/services/strapi-services/mini-apps';

export const useGetMiniAppsCategoriesSuspenseQuery = () => {
  return useSuspenseQuery({
    queryKey: ['mini-apps-categories'],
    queryFn: async () => {
      const response = await getMiniAppCategories();
      return response;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};
