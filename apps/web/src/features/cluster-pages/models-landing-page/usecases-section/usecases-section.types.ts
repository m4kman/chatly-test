import type { ModelUsecaseTab } from '@/types/strapi/cluster-pages/cluster-page-components';

export interface ScrollToUsecaseCardParams {
  cardId: string;
  tabId: number;
  topOffset?: number;
}

interface UsecaseTabProps {
  activeTabId: number;
  onTabClick: ({ cardId, tabId }: ScrollToUsecaseCardParams) => void;
}

export interface UsecasesTabsListProps extends UsecaseTabProps {
  usecaseTabs: ModelUsecaseTab[];
}

export interface UsecaseTabItemProps extends UsecaseTabProps {
  usecaseTab: ModelUsecaseTab;
}
