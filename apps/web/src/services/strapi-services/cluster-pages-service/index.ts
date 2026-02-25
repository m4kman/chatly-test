import type {
  AiChatPageTemplates,
  Templates,
} from '@/types/strapi/cluster-pages';

import type { AiTools } from '@/types/strapi/cluster-pages/ai-tools';
import { REVALIDATE_TAGS } from '@repo/constants/revalidate-tags';
import { strapiClient } from '@repo/libs/api-clients/strapi-client';
import { STRAPI_API_PATH } from '@/constants/strapi-endpoints';

export const getClusterPageBySlugAndTemplate = async <
  T extends keyof Templates,
>(
  slug: string,
  templateName: T
) => {
  const { data } = await strapiClient.get<Templates[T]>(
    `${STRAPI_API_PATH.CLUSTER_PAGES}/${templateName}/${slug}`,
    {
      next: {
        tags: [REVALIDATE_TAGS.CLUSTER_PAGES],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getAiChatPageBySlug = async (slug: string) => {
  const { data } = await strapiClient.get<AiChatPageTemplates>(
    `${STRAPI_API_PATH.AI_CHAT_PAGE}?slug=${slug}`,
    {
      next: {
        tags: [REVALIDATE_TAGS.CLUSTER_PAGES],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getAllModelsSlugs = async () => {
  const { data } = await strapiClient.get<string[]>(
    STRAPI_API_PATH.ALL_MODELS_SLUGS,
    {
      next: {
        tags: [REVALIDATE_TAGS.CLUSTER_PAGES],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getAiChatTemplatePages = async () => {
  const { data } = await strapiClient.get<string[]>(
    STRAPI_API_PATH.AI_CHAT_SLUGS,
    {
      next: {
        tags: [REVALIDATE_TAGS.CLUSTER_PAGES],
      },
      cache: 'force-cache',
    },
    {
      throwOnError: true,
    }
  );

  return data ?? [];
};

export const getDefaultTemplate = async (
  templateName: string,
  toolType: string
) => {
  const { data } = await strapiClient.get<{
    defaultTemplate: { template: AiTools[] };
    defaultTool: { template: Record<string, unknown>[] };
  }>(
    `${STRAPI_API_PATH.DEFAULT_TEMPLATES}/${templateName}/${toolType}`,
    {
      next: {
        tags: [REVALIDATE_TAGS.CLUSTER_PAGES],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data ?? [];
};
