import type { ClusterPagesAPIResponse } from '..';
import type {
  AiToolsFooterSection,
  BrandsMarqueeSection,
  FaqSection,
  Feature,
  InfoSection,
  MarketingCardsSection,
  OtherToolsInfoSection,
  SolutionsSection,
  TestimonialsSection,
} from '../cluster-page-components';

export interface AiTools {
  __component: string;
  id: number;
  brandsMarqueeSection: BrandsMarqueeSection;
  marketingCardsSection: MarketingCardsSection;
  solutionsSection: SolutionsSection;
  testimonialsSection: TestimonialsSection;
  faqSection: FaqSection;
  footerSection: AiToolsFooterSection;
  otherToolsInfoSection: OtherToolsInfoSection;
  infoSection: InfoSection;
  featuresSection: Feature[];
}

export interface AiToolsAPIResponse extends ClusterPagesAPIResponse<AiTools> {}
