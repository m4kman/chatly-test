import type { DocsTemplate } from '@/types/strapi/docs-template';

import { strapiClient } from '@repo/libs/api-clients/strapi-client';

export const getDocsTemplatesCategories = async () => {
  const { data } = await strapiClient.get<string[]>(
    '/api/docs-templates/categories',
    {},
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getDocsTemplates = async ({
  page = 1,
  pageSize = 100,
  category,
}: {
  page?: number;
  pageSize?: number;
  category?: string;
}) => {
  const params: Record<string, string> = {
    page: String(page),
    pageSize: String(pageSize),
  };

  if (category) {
    params.category = category;
  }

  const { data } = await strapiClient.get<DocsTemplate[]>(
    `/api/docs-templates`,
    {
      params,
    },
    {
      throwOnError: true,
    }
  );
  return data;
};
