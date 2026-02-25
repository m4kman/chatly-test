'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import type { BlogsSection } from '@/types/strapi/cluster-pages/cluster-page-components';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { LoaderIcon } from '@repo/icons/loader';
import { Button } from '@repo/ui/button';

import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

import { BlogCard } from '../../../common/blog-card';

import { BlogsSkeleton } from './blogs-skeleton';
import { useBlogsByTopic } from './use-blogs-by-topic';

interface BlogsByTopicSectionProps extends BlogsSection {
  blogs: Blog[];
  shouldShowBlogs: boolean;
  totalBlogsCount: number;
  blogCategories: string[];
  isNewsPage?: boolean;
}

export const BlogsByTopicSection: FC<BlogsByTopicSectionProps> = ({
  title,
  showMoreButtonText,
  showLessButtonText,
  blogs,
  shouldShowBlogs,
  totalBlogsCount,
  blogCategories,
  isNewsPage = false,
}) => {
  const {
    categories,
    blogs: displayedBlogs,
    handleCategoryChange,
    buttonState,
    handleButtonClick,
    isFetching,
    buttonText,
  } = useBlogsByTopic({
    blogs,
    totalBlogsCount,
    blogCategories,
    isNewsPage,
    showMoreButtonText,
    showLessButtonText,
  });

  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-8 px-4 py-20 tablet:px-10 tablet:py-20 laptop:gap-16 laptop:p-20 desktop:px-32 desktop:py-20">
        <div className="flex w-full flex-col items-center justify-center gap-6 tablet:gap-8">
          <h2 className="text-heading-lg font-bold tablet:text-heading-2xl laptop:text-heading-xl">
            {title}
          </h2>
          <Tabs
            defaultValue="All"
            onValueChange={handleCategoryChange}
            className="mx-auto w-full max-w-[calc(100%-60px)]"
          >
            <TabsList className="flex justify-start gap-1 border-none tablet:gap-2 desktop:gap-4">
              {shouldShowBlogs &&
                categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    variant="primary"
                    size="md"
                    className="rounded-full"
                  >
                    {category}
                  </TabsTrigger>
                ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="flex w-full flex-col items-center justify-center gap-8 tablet:gap-16">
          {shouldShowBlogs && (
            <div className="grid max-w-[1184px] grid-cols-1 gap-8 tablet:grid-cols-2 tablet:gap-x-8 tablet:gap-y-16 laptop:grid-cols-3">
              {displayedBlogs?.map((blog) => (
                <BlogCard key={blog.id} {...blog} />
              ))}
              {isFetching && <BlogsSkeleton />}
            </div>
          )}
          {buttonState && (
            <Button
              variant="secondary"
              size="md"
              onClick={handleButtonClick}
              disabled={isFetching}
            >
              {isFetching ? (
                <>
                  <LoaderIcon className="size-5 animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>{buttonText}</span>
                  <ChevronRightIcon className="size-5" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
