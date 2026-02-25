import type {
  ModelUsecase,
  ModelUsecaseTab,
} from '@/types/strapi/cluster-pages/cluster-page-components';

import { useMemo, useState } from 'react';

export const useUsecasesSection = ({
  usecaseItems,
  usecaseTabs,
}: {
  usecaseItems: ModelUsecase[];
  usecaseTabs: ModelUsecaseTab[];
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    usecaseTabs[0]?.relatedUsecaseCardHeading ?? ''
  );

  const handleTabClick = (tabHeading: string) => {
    setActiveTab(tabHeading);
  };

  const activeTabContent = useMemo(() => {
    return usecaseItems.find((item) => item.heading === activeTab);
  }, [usecaseItems, activeTab]);

  return {
    activeTab,
    handleTabClick,
    activeTabContent,
  };
};
