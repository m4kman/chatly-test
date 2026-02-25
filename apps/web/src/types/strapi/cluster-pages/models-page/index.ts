import type { ClusterPagesAPIResponse } from '..';
import type {
  FeaturesSection,
  FooterSection,
  ModelsheroSection,
  ModelsOverviewSection,
  ModelsUsecaseSection,
} from '../cluster-page-components';

export interface ModelsPageAPIResponse extends ClusterPagesAPIResponse<ModelsPage> {}

export interface ModelsPage {
  __component: string;
  id: number;
  heroSection: ModelsheroSection;
  overviewSection: ModelsOverviewSection;
  usecaseSection: ModelsUsecaseSection;
  usecasesCarouselSection: ModelsUsecaseSection;
  featuresSection: FeaturesSection;
  footerSection: FooterSection;
}
