'use client';

import type { FC } from 'react';

import type { MiniAppTabItem } from '@/types/strapi/mini-apps';
import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

interface MiniAppTabsListProps {
  tabItems: string[];
  activeTab: MiniAppTabItem;
  handleTabClick: (tabTitle: string) => void;
}

export const MiniAppTabsList: FC<MiniAppTabsListProps> = ({
  tabItems,
  activeTab,
  handleTabClick,
}) => {
  return (
    <Tabs value={activeTab.tabTitle}>
      <TabsList className="mx-auto w-fit min-w-full justify-center gap-3 border-none px-0">
        {tabItems.map((category) => (
          <TabsTrigger
            key={category}
            value={category}
            // TODO: Fix detached tab component here once variants are created
            className="rounded-full bg-fill-secondary-hover px-4 py-1.5 text-label-md font-medium text-primary data-[state=active]:bg-surface-inverse data-[state=active]:text-inverse"
            onClick={() => handleTabClick(category)}
          >
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
