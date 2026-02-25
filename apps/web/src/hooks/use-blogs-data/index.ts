import type { Blog } from '@/types/strapi/blogs';

import { useInfiniteQuery } from '@tanstack/react-query';
import {
  BLOG_BY_TOPIC_DEFAULT_CATEGORY,
  BLOGS_PER_PAGE_ON_HOMEPAGE,
  INITIAL_PAGE_NUMBER,
} from '@/constants/blogs/blogs-home-page';
import { BLOGS_BY_TOPIC_QUERY_KEY } from '@/features/cluster-pages/blogs/blog-homepage/blogs-sections/blogs-by-topic/blogs-by-topic.constants';
import { getBlogs } from '@/services/strapi-services/blogs-service';

interface UseBlogsDataProps {
  isNewsPage: boolean;
  selectedCategory: string;
  blogs: Blog[];
  totalBlogsCount: number;
}

export const useBlogsData = ({
  isNewsPage,
  selectedCategory,
  blogs,
  totalBlogsCount,
}: UseBlogsDataProps) => {
  const isDefaultCategory = selectedCategory === BLOG_BY_TOPIC_DEFAULT_CATEGORY;

  return useInfiniteQuery({
    queryKey: [`${BLOGS_BY_TOPIC_QUERY_KEY}-${isNewsPage}`, selectedCategory],
    initialPageParam: INITIAL_PAGE_NUMBER,
    queryFn: ({ pageParam }) =>
      getBlogs({
        page: pageParam,
        limit: BLOGS_PER_PAGE_ON_HOMEPAGE,
        category: selectedCategory,
        isNews: isNewsPage,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const totalFetched = allPages.reduce(
        (acc, page) => acc + page.blogs.length,
        0
      );
      if (totalFetched >= lastPage.totalCount) {
        return undefined;
      }

      return allPages.length + 1;
    },
    select: (data) => data.pages.flatMap((page) => page.blogs),
    initialData: isDefaultCategory
      ? {
          pages: [{ blogs, totalCount: totalBlogsCount }],
          pageParams: [INITIAL_PAGE_NUMBER],
        }
      : undefined,
    staleTime: isDefaultCategory ? Infinity : 0,
  });
};
