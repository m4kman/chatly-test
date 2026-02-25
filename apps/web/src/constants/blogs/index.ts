import type { Blog } from '@/types/strapi/blogs';

export const BLOG_PAGE_SECTIONS: (keyof Blog)[] = [
  'bannerCard',
  'bannerCTA',
  'body',
  'relatedBlogs',
  'faqSection',
  'footerSection',
];
