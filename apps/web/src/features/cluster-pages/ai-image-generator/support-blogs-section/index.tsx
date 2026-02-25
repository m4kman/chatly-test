'use client';

import type { FC } from 'react';

import type { Blog } from '@/types/strapi/blogs';

import { BlogsCarousel } from './blogs-carousel';

interface SupportBlogsSectionProps {
  title: string;
  subtitle: string;
  supportBlogsTitle: string;
  supportBlogs: Blog[];
}

export const SupportBlogsSection: FC<SupportBlogsSectionProps> = ({
  title,
  subtitle,
  supportBlogsTitle,
  supportBlogs,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-7 px-4 py-8 tablet:gap-8 tablet:px-8 tablet:py-20 desktop-sm:gap-10">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <div className="flex w-full max-w-[1184px] flex-col items-start justify-start gap-7 overflow-hidden">
        <p className="text-label-xl font-medium text-primary">
          {supportBlogsTitle}
        </p>
        <BlogsCarousel supportBlogs={supportBlogs} />
      </div>
    </div>
  );
};
