import type { MetadataRoute } from 'next';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';

import {
  generateAiChatSitemap,
  generateBlogsSitemap,
  generateModelPageSitemap,
  generateNewsSitemap,
  generateSitemap,
} from '@/utils/sitemap';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;

  const mainRoutes = [
    APP_URL,
    `${APP_URL}${ABSOLUTE_ROUTES.IMAGE}`,
    `${APP_URL}${ABSOLUTE_ROUTES.SUPPORT}`,
    `${APP_URL}${ABSOLUTE_ROUTES.LANDING_PAGE}`,
    `${APP_URL}${ABSOLUTE_ROUTES.CHAT}`,
    `${APP_URL}${ABSOLUTE_ROUTES.BLOG}`,
    `${APP_URL}${ABSOLUTE_ROUTES.NEWS}`,
    `${APP_URL}${ABSOLUTE_ROUTES.DOCS}`,
  ];

  const logoRoutes = [
    `${APP_URL}${ABSOLUTE_ROUTES.FAVICON_ICO}`,
    `${APP_URL}${ABSOLUTE_ROUTES.FAVICON_ICO}?v=7`,
    `${APP_URL}${ABSOLUTE_ROUTES.FAVICON}?v=7`,
    `${APP_URL}${ABSOLUTE_ROUTES.FAVICON_DARK}?v=7`,
    `${APP_URL}${ABSOLUTE_ROUTES.FAVICON_LIGHT}?v=7`,
  ];

  const policyRoutes = [
    `${APP_URL}${ABSOLUTE_ROUTES.TERMS_AND_SERVICES}`,
    `${APP_URL}${ABSOLUTE_ROUTES.PRIVACY_POLICY}`,
    `${APP_URL}${ABSOLUTE_ROUTES.REFUND_POLICY}`,
  ];

  const aiImageGeneratorRoutes = [
    `${APP_URL}${ABSOLUTE_ROUTES.AI_IMAGE_GENERATOR}`,
  ];

  const generatedSitemap = generateSitemap([
    ...mainRoutes,
    ...logoRoutes,
    ...policyRoutes,
    ...aiImageGeneratorRoutes,
  ]);

  const clusterPageSitemap = await generateModelPageSitemap();
  const blogsSitemap = await generateBlogsSitemap();
  const newsSitemap = await generateNewsSitemap();
  const aiChatSitemap = await generateAiChatSitemap();

  return [
    ...generatedSitemap,
    ...blogsSitemap,
    ...newsSitemap,
    ...clusterPageSitemap,
    ...aiChatSitemap,
  ];
}
