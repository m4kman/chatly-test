'use client';

import type { FC } from 'react';
import type { ModelUsecaseTab } from '@/types/strapi/cluster-pages/cluster-page-components';

import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

interface UseCasesProps {
  usecaseTabs: ModelUsecaseTab[];
  activeTab: string;
  onTabClick: (tabHeading: string) => void;
}

export const UsecasesTabsList: FC<UseCasesProps> = ({
  usecaseTabs,
  activeTab,
  onTabClick,
}) => {
  return (
    <Tabs value={activeTab} onValueChange={onTabClick} className="w-full px-4">
      <TabsList className="mx-auto flex w-fit max-w-[1132px] justify-start gap-3 border-none">
        {usecaseTabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.relatedUsecaseCardHeading}
            variant="secondary"
            size="md"
            className="rounded-full"
          >
            {tab.tabTitle}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
