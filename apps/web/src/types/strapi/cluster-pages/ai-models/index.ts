import type { ClusterPagesAPIResponse } from '..';
import type {
  BenefitsSection,
  BrandsMarqueeSection,
  FaqSection,
  FeaturesSection,
  FooterSection,
  GridSection,
  HeroSection,
} from '../cluster-page-components';

export interface AiModelsAPIResponse extends ClusterPagesAPIResponse<AiModels> {}

export interface AiModels {
  __component: string;
  id: number;
  heroSection: HeroSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  gridSection: GridSection;
  featuresSection: FeaturesSection;
  benefitsSection: BenefitsSection;
  faqSection: FaqSection;
  footerSection: FooterSection;
}
