import type { ClusterPagesAPIResponse } from '..';

import type {
  AiToolsSection,
  BenefitsSection,
  BlogsSection,
  BrandsMarqueeSection,
  FaqSection,
  FeaturesSection,
  FooterSection,
  HeroSection,
  ImageCreationSection,
  ImageGeneratorCategorySection,
  ModelCardsSection,
  SubscriptionSection,
  TestimonialsSection,
} from '../cluster-page-components';
import type { LandingPageTemplate } from '@/features/cluster-pages/landing-page/landing-page.constants';

export interface AiImageGeneratorPage {
  __component: LandingPageTemplate.AI_IMAGE_GENERATOR;
  id: number;
  heroSection: HeroSection;
  imageCreationSection: ImageCreationSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  featuresSection: FeaturesSection;
  benefitsSection: BenefitsSection;
  imageGeneratorCategorySection: ImageGeneratorCategorySection;
  imageGenerationFeatures: FeaturesSection;
  chatlyModels: ModelCardsSection;
  testimonialsSection: TestimonialsSection;
  subscriptionSection: SubscriptionSection;
  supportBlogs: BlogsSection;
  aiToolsSection: AiToolsSection;
  faqSection: FaqSection;
  footerSection: FooterSection;
}

export interface AiImageGeneratorPageAPIResponse extends ClusterPagesAPIResponse<AiImageGeneratorPage> {}
