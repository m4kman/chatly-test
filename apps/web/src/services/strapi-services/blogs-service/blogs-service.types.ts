import type { Blog } from '@/types/strapi/blogs';

export interface GetBlogsParams {
  page: number;
  limit: number;
  category: string;
  isNews: boolean;
}

export interface GetBlogsResponse {
  blogs: Blog[];
  totalCount: number;
}

export interface GetInitialBlogsDataParams {
  isNews: boolean;
}

export interface GetInitialBlogsDataResponse {
  latestBlogs: Blog[];
  featuredBlog: Blog;
  categories: string[];
}
