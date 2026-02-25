import type {
  GetAllMiniAppsSlugsResponse,
  GetMiniAppAPIResponse,
  GetMiniAppCategoriesResponse,
  GetMiniAppMetadataResponse,
  GetMiniAppsParams,
  GetMiniAppsResponse,
} from './mini-apps.types';
import type {
  MiniAppMetadata,
  MiniAppTemplate,
} from '@/types/strapi/mini-apps';
import { REVALIDATE_TAGS } from '@repo/constants/revalidate-tags';
import { strapiClient } from '@repo/libs/api-clients/strapi-client';

import { STRAPI_API_PATH } from '@/constants/strapi-endpoints';
import {
  generateGetAllMiniAppsSlugsParams,
  generateGetMiniAppBySlugParams,
  generateGetMiniAppCategoriesParams,
  generateGetMiniAppMetadataParams,
  generateGetMiniAppsParams,
} from './mini-apps-service.utils';

export const getMiniAppCategories = async () => {
  const { data } = await strapiClient.get<GetMiniAppCategoriesResponse>(
    STRAPI_API_PATH.MINI_APP_CATEGORIES,
    {
      params: generateGetMiniAppCategoriesParams(),
      next: {
        tags: [REVALIDATE_TAGS.MINI_APPS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getMiniApps = async ({
  categoryId,
  page,
  pageSize,
}: GetMiniAppsParams) => {
  const { data } = await strapiClient.get<GetMiniAppsResponse>(
    STRAPI_API_PATH.MINI_APPS,
    {
      params: generateGetMiniAppsParams({ categoryId, page, pageSize }),
      next: {
        tags: [REVALIDATE_TAGS.MINI_APPS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getMiniAppBySlug = async (
  slug: string
): Promise<MiniAppTemplate> => {
  const { data } = await strapiClient.get<GetMiniAppAPIResponse>(
    STRAPI_API_PATH.MINI_APPS,
    {
      params: generateGetMiniAppBySlugParams(slug),
      next: {
        tags: [REVALIDATE_TAGS.MINI_APPS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data.data[0];
};

export const getAllMiniAppsSlugs = async (): Promise<string[]> => {
  const { data } = await strapiClient.get<GetAllMiniAppsSlugsResponse>(
    STRAPI_API_PATH.MINI_APPS,
    {
      params: generateGetAllMiniAppsSlugsParams(),
      next: {
        tags: [REVALIDATE_TAGS.MINI_APPS],
      },
    },
    {
      throwOnError: true,
    }
  );

  const slugs = data.data.map((item) => item.slug);

  return slugs;
};

export const getMiniAppMetadata = async (
  slug: string
): Promise<MiniAppMetadata> => {
  const {
    data: {
      data: [miniApp],
    },
  } = await strapiClient.get<GetMiniAppMetadataResponse>(
    STRAPI_API_PATH.MINI_APPS,
    {
      params: generateGetMiniAppMetadataParams(slug),
      next: {
        tags: [REVALIDATE_TAGS.MINI_APPS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return miniApp?.appMetaData;
};
