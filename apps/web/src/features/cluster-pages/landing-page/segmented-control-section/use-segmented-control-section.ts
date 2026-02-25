import type { Tab } from '@/types/strapi/cluster-pages/cluster-page-components';

import { useEffect, useState } from 'react';

export const useSegmentedControlSection = (tabs: Tab[]) => {
  const [activeId, setActiveId] = useState(0);

  useEffect(() => {
    if (tabs.length > 0) setActiveId(tabs[0].id);
  }, [tabs]);

  const activeTab = tabs.find((tab) => tab.id === activeId);
  const tabBarTabs = tabs.map((tab) => {
    return {
      id: tab.id,
      title: tab.title,
      icon: tab.icon,
    };
  });

  return {
    activeId,
    setActiveId,
    activeTab,
    tabBarTabs,
  };
};
