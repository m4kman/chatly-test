import type { ClusterPagesAPIResponse } from '..';
import type {
  BlogsHomepageHeroSection,
  BlogsSection,
  FooterSection,
} from '../cluster-page-components';

export interface BlogHomeAPIResponse extends ClusterPagesAPIResponse<BlogHome> {}

export interface BlogHome {
  __component: string;
  id: number;
  blogsHomepageHeroSection: BlogsHomepageHeroSection;
  latestBlogsSection: BlogsSection;
  blogsByTopicSection: BlogsSection;
  footerSection: FooterSection;
}
