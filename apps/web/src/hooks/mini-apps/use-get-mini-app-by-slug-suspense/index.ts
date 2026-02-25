import { useSuspenseQuery } from '@tanstack/react-query';

import { getMiniAppBySlug } from '@/services/strapi-services/mini-apps';

export const useGetMiniAppBySlugSuspense = (slug: string) => {
  return useSuspenseQuery({
    queryKey: ['mini-app-by-slug', slug],
    queryFn: async () => {
      const response = await getMiniAppBySlug(slug);
      return response;
    },
  });
};
