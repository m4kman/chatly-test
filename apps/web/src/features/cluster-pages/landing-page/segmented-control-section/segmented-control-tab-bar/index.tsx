import type { FC } from 'react';

import type { Tab } from '@/types/strapi/cluster-pages/cluster-page-components';

import { SegmentedControlTab } from './segmented-control-tab';

interface SegmentedControlTabBarProps {
  tabs: Omit<Tab, 'image'>[];
  active: number;
  setActive: (id: number) => void;
}

export const SegmentedControlTabBar: FC<SegmentedControlTabBarProps> = ({
  tabs,
  active,
  setActive,
}) => {
  return (
    <>
      <div className="hidden items-center justify-center rounded-[14px] bg-surface-tertiary p-0.5 tablet:flex">
        {tabs.map((tab) => (
          <SegmentedControlTab
            key={tab.id}
            {...tab}
            icon={tab.icon.url}
            active={active}
            setActive={setActive}
          />
        ))}
      </div>
      <div className="flex items-center justify-center rounded-[10px] bg-surface-tertiary p-0.5 tablet:hidden">
        {tabs.slice(0, 3).map((tab) => (
          <SegmentedControlTab
            key={tab.id}
            {...tab}
            icon={tab.icon.url}
            active={active}
            setActive={setActive}
          />
        ))}
      </div>
    </>
  );
};
