import type { GetMiniAppsParams } from './mini-apps.types';

const generatePaginationParams = (page: number, pageSize: number) => ({
  'pagination[page]': String(page),
  'pagination[pageSize]': String(pageSize),
});

export const generateGetMiniAppCategoriesParams = () => ({
  sort: 'priority:desc',
});

export const generateGetMiniAppMetadataParams = (slug: string) => ({
  'filters[slug][$eq]': slug,
  'populate[appMetaData][fields][0]': '*',
});

export const generateGetMiniAppsParams = ({
  categoryId,
  page,
  pageSize,
}: GetMiniAppsParams) => ({
  ...generatePaginationParams(page, pageSize),
  'filters[category]': String(categoryId),
  populate: 'appIcon',
  'filters[shouldListOnDashboard][$eq]': 'true',
});

export const generateGetMiniAppBySlugParams = (slug: string) => ({
  'filters[slug][$eq]': slug,
  'populate[appGenerationStepsSection][fields][0]': '*',
  'populate[appGenerationStepsSection][populate][generationSteps][fields][0]':
    '*',
  'populate[appGenerationStepsSection][populate][generationSteps][populate][image][fields][0]':
    '*',
  'populate[appGenerationStepsSection][populate][generationSteps][populate][video][fields][0]':
    '*',
  'populate[category][fields][0]': '*',
  'populate[appIcon][fields][0]': '*',

  // Form UI Config
  'populate[formUIConfig][populate]': '*',

  // SEO Data
  'populate[appTabsSection][populate][tabItems][fields][0]': '*',
  'populate[appTabsSection][populate][tabItems][populate][image][fields][0]':
    '*',
  'populate[appZFoldSection][fields][0]': '*',
  'populate[appZFoldSection][populate][zFoldItems][populate][image][fields][0]':
    '*',
  'populate[appSubscriptionSection][populate]': '*',
  'populate[appTestimonialsSection][populate][testimonials][populate][image][fields][0]':
    '*',
  'populate[appTestimonialsSection][populate][testimonials][populate][companyLogo][fields][0]':
    '*',
  'populate[appFaqsSection][populate][faqs][fields][0]': '*',
  'populate[appFooterSection][populate][image][fields][0]': '*',
});

export const generateGetAllMiniAppsSlugsParams = () => ({
  'fields[0]': 'slug',
});
