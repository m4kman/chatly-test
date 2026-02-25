import type {
  GetBlogsParams,
  GetBlogsResponse,
  GetInitialBlogsDataParams,
  GetInitialBlogsDataResponse,
} from './blogs-service.types';
import type { Blog } from '@/types/strapi/blogs';

import { REVALIDATE_TAGS } from '@repo/constants/revalidate-tags';
import { strapiClient } from '@repo/libs/api-clients/strapi-client';
import { BLOG_BY_TOPIC_DEFAULT_CATEGORY } from '@/constants/blogs/blogs-home-page';

import { STRAPI_API_PATH } from '@/constants/strapi-endpoints';

export const getBlogs = async ({
  page,
  limit,
  category,
  isNews,
}: GetBlogsParams): Promise<GetBlogsResponse> => {
  const params: Record<string, string> = {
    page: String(page),
    limit: String(limit),
  };

  if (category !== BLOG_BY_TOPIC_DEFAULT_CATEGORY) {
    params.category = category;
  }

  const { data } = await strapiClient.get<{
    data: Blog[];
    meta: {
      page: number;
      limit: number;
      totalCount: number;
    };
  }>(
    isNews ? STRAPI_API_PATH.NEWS : STRAPI_API_PATH.BLOGS,
    {
      params,
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return {
    blogs: data.data,
    totalCount: data.meta.totalCount,
  };
};

export const getInitialBlogsData = async ({
  isNews,
}: GetInitialBlogsDataParams): Promise<GetInitialBlogsDataResponse> => {
  const { data } = await strapiClient.get<{
    latestBlogs: Blog[];
    featuredBlog: Blog;
    categories: string[];
  }>(
    isNews
      ? STRAPI_API_PATH.INITIAL_NEWS_DATA
      : STRAPI_API_PATH.INITIAL_BLOGS_DATA,
    {
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return {
    latestBlogs: data.latestBlogs,
    featuredBlog: data.featuredBlog,
    categories: data.categories,
  };
};

export const getBlogBySlug = async (slug: string): Promise<Blog> => {
  const { data } = await strapiClient.get<Blog[]>(
    `${STRAPI_API_PATH.BLOGS}/${slug}`,
    {
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );
  return data[0];
};

export const getNewsBySlug = async (slug: string): Promise<Blog> => {
  const { data } = await strapiClient.get<Blog[]>(
    `${STRAPI_API_PATH.NEWS}/${slug}`,
    {
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );
  return data[0];
};

export const getAllBlogsSlugs = async () => {
  const { data } = await strapiClient.get<string[]>(
    STRAPI_API_PATH.ALL_BLOG_SLUGS,
    {
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const getAllNewsSlugs = async () => {
  const { data } = await strapiClient.get<string[]>(
    STRAPI_API_PATH.ALL_NEWS_SLUGS,
    {
      next: {
        tags: [REVALIDATE_TAGS.BLOGS],
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};
