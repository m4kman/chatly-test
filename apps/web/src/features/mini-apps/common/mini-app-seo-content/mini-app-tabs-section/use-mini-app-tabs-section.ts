import type { MiniAppTabItem } from '@/types/strapi/mini-apps';

import { useMemo, useState } from 'react';

export const useMiniAppTabsSection = ({
  tabItems,
}: {
  tabItems: MiniAppTabItem[];
}) => {
  const [activeTab, setActiveTab] = useState<MiniAppTabItem>(
    tabItems[0] ?? null
  );

  const uniqueTabTitles: string[] = useMemo(() => {
    if (!tabItems || tabItems.length === 0) return [];

    return Array.from(new Set(tabItems.map((tab) => tab.tabTitle)));
  }, [tabItems]);

  const handleTabClick = (tabTitle: string) => {
    const selectedTab = tabItems.find((tab) => tab.tabTitle === tabTitle);
    if (selectedTab) setActiveTab(selectedTab);
  };

  return {
    activeTab,
    uniqueTabTitles,
    handleTabClick,
  };
};
