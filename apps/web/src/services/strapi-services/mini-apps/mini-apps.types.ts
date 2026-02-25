import type {
  MiniAppCategory,
  MiniAppCoreInfo,
  MiniAppTemplate,
} from '@/types/strapi/mini-apps';

interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

interface Meta {
  pagination: Pagination;
}

export interface GetMiniAppCategoriesResponse {
  data: MiniAppCategory[];
  meta: Meta;
}

export interface GetMiniAppsParams {
  categoryId: number;
  page: number;
  pageSize: number;
}

export interface GetMiniAppsResponse {
  data: MiniAppCoreInfo[];
  meta: Meta;
}

export interface GetMiniAppAPIResponse {
  data: MiniAppTemplate[];
  meta: Meta;
}

interface MiniAppSlug {
  id: number;
  slug: string;
  documentId: string;
}

export interface GetAllMiniAppsSlugsResponse {
  data: MiniAppSlug[];
  meta: Meta;
}

export interface GetMiniAppMetadataResponse {
  data: MiniAppCoreInfo[];
  meta: Meta;
}
