'use client';

import type { FC } from 'react';

import type { Blog } from '@/types/strapi/blogs';
import type { BlogsHomepageHeroSection } from '@/types/strapi/cluster-pages/cluster-page-components';

import { FeaturedBlog } from './featured-blog';
import { HeroSectionHeader } from './hero-section-header';

interface HeroSectionProps extends BlogsHomepageHeroSection {
  featuredBlog: Blog;
  isNews?: boolean;
}

export const HeroSection: FC<HeroSectionProps> = ({
  id,
  chipText,
  description,
  featuredBlog,
  isNews,
}) => {
  return (
    <div className="mt-(--landing-page-navbar-height-mobile) flex flex-col items-center justify-start gap-8 overflow-hidden bg-linear-to-r from-[#A3D3ED] to-[#FFFFFF] px-4 py-10 tablet:mt-(--landing-page-navbar-height) tablet:px-10 tablet:py-20 laptop:gap-16 laptop:p-20 desktop:p-32">
      <HeroSectionHeader
        id={id}
        chipText={chipText}
        description={description}
        isNews={isNews}
      />
      {featuredBlog && <FeaturedBlog {...featuredBlog} />}
    </div>
  );
};
