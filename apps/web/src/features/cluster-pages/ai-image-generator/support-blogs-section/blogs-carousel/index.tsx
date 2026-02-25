import type { FC } from 'react';
import type { Blog } from '@/types/strapi/blogs';
import { ChevronLeftIcon } from '@repo/icons/chevron-left';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';

import * as React from 'react';
import { BlogCard } from '@/features/cluster-pages/blogs/common/blog-card';
import { useCarousel } from '@/hooks/use-carousel';

interface BlogsCarouselProps {
  supportBlogs: Blog[];
}

export const BlogsCarousel: FC<BlogsCarouselProps> = ({ supportBlogs }) => {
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
          {supportBlogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} variant="aiImageGenerator" />
          ))}
        </div>
      </div>
      {canScrollPrev && (
        <div className="absolute top-0 left-0 z-10 -mx-6 flex h-full items-center justify-between desktop:-left-1">
          <Button
            variant="icon-secondary"
            size="icon-xl"
            shape="pill"
            onClick={scrollPrev}
          >
            <ChevronLeftIcon />
          </Button>
        </div>
      )}
      {canScrollNext && (
        <div className="absolute top-0 right-0 z-10 -mx-6 flex h-full items-center justify-between desktop:-right-1">
          <Button
            variant="icon-secondary"
            size="icon-xl"
            shape="pill"
            onClick={scrollNext}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
    </div>
  );
};
