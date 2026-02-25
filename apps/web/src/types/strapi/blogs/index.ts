import type {
  FaqSection,
  FooterSection,
} from '../cluster-pages/cluster-page-components';
import type { Image } from '../cluster-pages/utility-types';

export interface Blog {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  locale: string | null;
  title: string;
  description: string;
  category: string;
  isFeatured: boolean;
  isNews: boolean;
  body: string;
  slug: string;
  thumbnail: Image;
  relatedBlogs: Blog[] | null;
  authorName: string;
  authorImage: Image;
  faqSection: FaqSection;
  bannerCard: BannerCard;
  bannerCTA: BannerCTA;
  metaTitle: string | null;
  metaDescription: string | null;
  footerSection: FooterSection;
  heroSectionCTA: BannerCTA;
}

export interface BannerCard {
  id: number;
  title: string;
  description: string;
  image: Image;
  link: string;
}

export interface BannerCTA {
  id: number;
  title: string;
  buttonText: string;
  buttonLink: string;
}
