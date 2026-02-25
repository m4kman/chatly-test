'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';

import { Button } from '@repo/ui/button';
import { BlogCard } from '@/features/cluster-pages/blogs/common/blog-card';
import { useCarousel } from '@/hooks/use-carousel';

export const HelpArticles: FC<{ supportBlogs: Blog[] | null }> = ({
  supportBlogs,
}) => {
  const { emblaRef, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel({
      loop: false,
      align: 'start',
      direction: 'ltr',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
    });
  if (!supportBlogs || supportBlogs.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="w-full overflow-hidden" ref={emblaRef}>
        <div className="flex items-center justify-start gap-4">
          {supportBlogs.map((blog, index) => (
            <BlogCard
              className="w-[245px] shrink-0 tablet:w-[245px] laptop:w-[245px] desktop-sm:w-[245px] desktop:w-[245px]"
              isSupportBlog
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              {...blog}
            />
          ))}
        </div>
      </div>
      {canScrollPrev && (
        <div className="absolute top-0 left-0 z-10 -mx-6 flex h-full items-center justify-between desktop:-left-1">
          <Button
            variant="ghost"
            size="icon-md"
            className="rounded-full bg-fill-secondary"
            onClick={scrollPrev}
          >
            <ChevronLeftIcon />
          </Button>
        </div>
      )}
      {canScrollNext && (
        <div className="absolute top-0 right-0 z-10 -mx-6 flex h-full items-center justify-between desktop:-right-1">
          <Button
            variant="ghost"
            size="icon-md"
            className="rounded-full bg-fill-secondary"
            onClick={scrollNext}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
    </div>
  );
};
