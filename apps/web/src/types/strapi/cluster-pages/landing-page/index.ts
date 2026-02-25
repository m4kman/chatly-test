import type { ClusterPagesAPIResponse } from '..';
import type {
  BrandsMarqueeSection,
  FaqSection,
  FeaturesSection,
  FooterSection,
  GridSection,
  HeroSection,
  ModelCardsSection,
  PromptsSection,
  SegmentedControl,
  SolutionsSection,
  TestimonialsSection,
} from '../cluster-page-components';

export interface LandingPageAPIResponse extends ClusterPagesAPIResponse<LandingPage> {}

export interface LandingPage {
  __component: string;
  id: number;
  heroSection: HeroSection;
  brandsMarqueeSection: BrandsMarqueeSection;
  segmentedControl: SegmentedControl;
  solutionsSection: SolutionsSection;
  gridSection: GridSection;
  promptsSection: PromptsSection;
  modelCardsSection: ModelCardsSection;
  featuresSection: FeaturesSection;
  testimonialsSection: TestimonialsSection;
  faqSection: FaqSection;
  footerSection: FooterSection;
}
