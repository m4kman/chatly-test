import type { DocsTemplate } from '@/types/strapi/docs-template';

export enum UseDocsTemplatesSource {
  DASHBOARD = 'dashboard',
  LANDING_PAGE = 'landing-page',
}

export interface UseDocsTemplatesParams {
  category: string;
  pageSize?: number;
  initialData?: {
    pages: DocsTemplate[][];
    pageParams: number[];
  };
  source?: UseDocsTemplatesSource;
}
