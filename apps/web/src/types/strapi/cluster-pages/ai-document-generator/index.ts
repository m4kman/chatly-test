import type { FeatureList } from '@repo/constants/features';
import type { ClusterPagesAPIResponse } from '..';

import type {
  AppFeatureTemplatesSection,
  BenefitsSection,
  BrandsMarqueeSection,
  FaqSection,
  FeaturedModelsBanner,
  FeaturesSection,
  FooterSection,
  HeroSection,
  OfferingCardsSection,
  TestimonialsSection,
} from '../cluster-page-components';
import type { LandingPageTemplate } from '@/features/cluster-pages/landing-page/landing-page.constants';

export interface AiDocumentGeneratorPage {
  __component:
    | LandingPageTemplate.AI_DOCUMENT_GENERATOR
    | LandingPageTemplate.AI_DOCUMENT_GENERATOR_CATEGORY;
  id: number;
  relatedFeature: FeatureList;
  heroSection: HeroSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  offeringsSection: OfferingCardsSection;
  featuresSection: FeaturesSection;
  generateDocsSection: FeaturesSection;
  docsTemplatesSection: AppFeatureTemplatesSection;
  userBasedFeaturesSection: FeaturesSection;
  benefitsSection: BenefitsSection;
  testimonialsSection: TestimonialsSection;
  integratedModelsBanner: FeaturedModelsBanner;
  faqSection: FaqSection;
  footerSection: FooterSection;
}

export interface AiDocumentGeneratorPageAPIResponse extends ClusterPagesAPIResponse<AiDocumentGeneratorPage> {}
