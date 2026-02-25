import type { ClusterPagesAPIResponse } from '..';

import type {
  BrandsMarqueeSection,
  FaqSection,
  FeaturesSection,
  FooterSection,
  HeroSection,
  InfoSection,
  MarketingCardsSection,
  ModelCardsSection,
  OfferingCardsSection,
  PromptsSection,
  SolutionsSection,
  TestimonialsSection,
} from '../cluster-page-components';
import type { LandingPageTemplate } from '@/features/cluster-pages/landing-page/landing-page.constants';

export interface AiChatAPIResponse extends ClusterPagesAPIResponse<AiChat> {}

export interface AiChat {
  __component: LandingPageTemplate.AI_CHAT;
  id: number;
  heroSection: HeroSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  offeringCardsSection: OfferingCardsSection;
  solutionsSection: SolutionsSection;
  marketingCardsSection: MarketingCardsSection;
  promptsSection: PromptsSection;
  modelCardsSection: ModelCardsSection;
  featuresSection: FeaturesSection;
  testimonialsSection: TestimonialsSection;
  faqSection: FaqSection;
  footerSection: FooterSection;
  infoSection: InfoSection;
}
