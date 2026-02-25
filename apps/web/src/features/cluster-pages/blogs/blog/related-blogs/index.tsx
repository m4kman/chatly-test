'use client';

import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';

import { Button } from '@repo/ui/button';
import { useCarousel } from '@/hooks/use-carousel';

import { BlogCard } from '../../common/blog-card';

export const RelatedBlogs: FC<{ blogs: Blog[] | null }> = ({ blogs }) => {
  const { emblaRef, scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel({
      loop: false,
      align: 'start',
      direction: 'ltr',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
    });

  if (!blogs || blogs.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 bg-linear-to-r from-[#A3D3ED] to-[#FFFFFF] px-4 py-16 tablet:px-10 tablet:py-20 laptop:p-16 desktop:gap-16 desktop:p-20">
      <p className="text-heading-xs font-semibold tablet:text-heading-2xl desktop:text-heading-xl">
        More topics you may like
      </p>
      <div className="relative">
        <div
          className="w-[327px] overflow-hidden tablet:w-[688px] laptop:w-[896px] desktop:w-[1280px]"
          ref={emblaRef}
        >
          <div className="flex h-[352px] items-center justify-start gap-6">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                {...blog}
                isRelatedBlog
                className="w-[327px] shrink-0 tablet:w-[213px] laptop:w-[283px] desktop:w-[302px]"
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
    </div>
  );
};
