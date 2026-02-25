'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import type { BlogsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

import { BlogCard } from '../../../common/blog-card';

import { useLatestBlogsSection } from './use-latest-blogs-section';

interface LatestBlogsSectionProps extends BlogsSection {
  blogs: Blog[];
  shouldShowBlogs: boolean;
}

export const LatestBlogsSection: FC<LatestBlogsSectionProps> = ({
  title,
  showMoreButtonText,
  showLessButtonText,
  blogs,
  shouldShowBlogs,
}) => {
  const {
    latestBlogs,
    shouldShowAllBlogs,
    shouldShowButton,
    handleShowAllBlogs,
  } = useLatestBlogsSection(blogs);
  return (
    <div className="flex flex-col items-center justify-center gap-16 px-4 py-20 tablet:px-10 tablet:py-20 laptop:p-20 desktop:px-32 desktop:py-20">
      <div className="flex flex-col items-center justify-center gap-8 tablet:gap-16">
        <h2 className="text-center text-heading-lg font-bold tablet:text-heading-2xl laptop:text-heading-xl">
          {title}
        </h2>
        <div className="grid max-w-[1184px] grid-cols-1 gap-5 laptop:grid-cols-3 laptop:gap-8">
          {shouldShowBlogs &&
            latestBlogs.map((blog: Blog) => (
              <BlogCard key={blog.id} {...blog} className="tablet:w-[448px]" />
            ))}
        </div>
      </div>
      {shouldShowButton && (
        <Button variant="secondary" size="md" onClick={handleShowAllBlogs}>
          {shouldShowAllBlogs ? (
            <span>{showLessButtonText}</span>
          ) : (
            <span>{showMoreButtonText}</span>
          )}
          <ChevronRightIcon className="size-5" />
        </Button>
      )}
    </div>
  );
};
