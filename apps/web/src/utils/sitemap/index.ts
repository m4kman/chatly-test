import type { MetadataRoute } from 'next';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';

import {
  getAllBlogsSlugs,
  getAllNewsSlugs,
} from '@/services/strapi-services/blogs-service';
import {
  getAiChatTemplatePages,
  getAllModelsSlugs,
} from '@/services/strapi-services/cluster-pages-service';

/**
 * Generates a sitemap for a website with top priority routes.
 *
 * @param {string[]} topPriorityRoutes - An array of routes that should be given the highest priority in the sitemap.
 * @returns {MetadataRoute.Sitemap} - The generated sitemap containing the top priority routes.
 */
export const generateSitemap = (
  topPriorityRoutes: string[]
): MetadataRoute.Sitemap => {
  const sitemapRoutes: MetadataRoute.Sitemap = topPriorityRoutes.map(
    (route) => ({
      url: route,
      changeFrequency: 'daily',
      priority: 1,
    })
  );

  return sitemapRoutes;
};

export const generateBlogsSitemap =
  async (): Promise<MetadataRoute.Sitemap> => {
    const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;
    const blogSlugs = await getAllBlogsSlugs();
    const blogsSitemap: MetadataRoute.Sitemap = blogSlugs.map((slug) => {
      return {
        url: `${APP_URL}${ABSOLUTE_ROUTES.BLOG}/${slug}`,
        changeFrequency: 'daily',
        priority: 1,
      };
    });

    return blogsSitemap;
  };

export const generateNewsSitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;
  const newsSlugs = await getAllNewsSlugs();
  const newsSitemap: MetadataRoute.Sitemap = newsSlugs.map((slug) => {
    return {
      url: `${APP_URL}${ABSOLUTE_ROUTES.NEWS}/${slug}`,
      changeFrequency: 'daily',
      priority: 1,
    };
  });

  return newsSitemap;
};

export const generateModelPageSitemap =
  async (): Promise<MetadataRoute.Sitemap> => {
    const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;
    const aiModelSlugs = await getAllModelsSlugs();
    const clusterPageSitemap: MetadataRoute.Sitemap = aiModelSlugs.map(
      (slug) => {
        return {
          url: `${APP_URL}${ABSOLUTE_ROUTES.AI_MODELS}/${slug}`,
          changeFrequency: 'daily',
          priority: 1,
        };
      }
    );

    const aiModelDefaultSitemap = {
      url: `${APP_URL}${ABSOLUTE_ROUTES.AI_MODELS}`,
      changeFrequency: 'daily',
      priority: 1,
    } as const;

    return [...clusterPageSitemap, aiModelDefaultSitemap];
  };

export const generateAiChatSitemap =
  async (): Promise<MetadataRoute.Sitemap> => {
    const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;
    const aiChatSlugs = await getAiChatTemplatePages();
    const aiChatSitemap: MetadataRoute.Sitemap = aiChatSlugs.map((slug) => {
      return {
        url: `${APP_URL}/${slug}`,
        changeFrequency: 'daily',
        priority: 1,
      };
    });

    return aiChatSitemap;
  };
