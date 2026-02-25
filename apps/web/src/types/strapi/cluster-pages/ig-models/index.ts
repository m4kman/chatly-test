import type { ClusterPagesAPIResponse } from '..';
import type {
  BenefitsSection,
  BrandsMarqueeSection,
  FaqSection,
  FeaturesSection,
  FooterSection,
  ImageGenerationHeroSection,
  ModelsUsecaseSection,
  OfferingCardsSection,
  TestimonialsSection,
} from '../cluster-page-components';

export interface IgModelsAPIResponse extends ClusterPagesAPIResponse<IgModels> {}

export interface IgModels {
  __component: string;
  id: number;
  heroSection: ImageGenerationHeroSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  useCaseSection: ModelsUsecaseSection;
  zFoldSection: FeaturesSection;
  modelCapabilitiesSection: OfferingCardsSection;
  modelBenchmarksSection: BenefitsSection;
  featuresSection: FeaturesSection;
  testimonialsSection: TestimonialsSection;
  faqSection: FaqSection;
  footerSection: FooterSection;
}
