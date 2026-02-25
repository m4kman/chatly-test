import type { FC } from 'react';

import type {
  BannerCard as BannerCardType,
  BannerCTA as BannerCTAType,
} from '@/types/strapi/blogs';
import { BannerCard } from '@/features/cluster-pages/blogs/blog/sidebar/banner-card';
import { BannerCTA } from '@/features/cluster-pages/blogs/blog/sidebar/banner-cta';

interface BlogSidebarProps {
  bannerCard: BannerCardType;
  bannerCTA: BannerCTAType;
}

export const BlogSidebar: FC<BlogSidebarProps> = ({
  bannerCard,
  bannerCTA,
}) => {
  return (
    <div className="sticky top-(--landing-page-navbar-height) hidden shrink-0 flex-col items-start justify-center gap-8 laptop:flex laptop:w-[244px] desktop:w-[300px]">
      <BannerCard {...bannerCard} />
      <BannerCTA {...bannerCTA} />
    </div>
  );
};
