import type { Feed } from '@/types/strapi/feed';

import { strapiClient } from '@repo/libs/api-clients/strapi-client';
import { STRAPI_API_PATH } from '@/constants/strapi-endpoints';

export const getAllFeed = async ({
  page = 1,
  pageSize = 100,
  category,
}: {
  page?: number;
  pageSize?: number;
  category: string | undefined;
}): Promise<Feed[]> => {
  const params: Record<string, string> = {
    page: String(page),
    pageSize: String(pageSize),
  };

  if (category) {
    params.category = category;
  }
  const { data } = await strapiClient.get<Feed[]>(
    STRAPI_API_PATH.FEED,
    {
      params,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getFeedCategories = async (): Promise<string[]> => {
  const { data } = await strapiClient.get<string[]>(
    `${STRAPI_API_PATH.FEED}/categories`,
    {},
    {
      throwOnError: true,
    }
  );
  return data;
};
