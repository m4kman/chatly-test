'use client';

import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppTabsList } from './mini-app-tabs-list';
import { MiniAppTabsSectionItem } from './mini-app-tabs-section-item';
import { useMiniAppTabsSection } from './use-mini-app-tabs-section';

export const MiniAppsTabsSection: FC = () => {
  const { appTabsSection } = useMiniAppContext();

  const { activeTab, uniqueTabTitles, handleTabClick } = useMiniAppTabsSection({
    tabItems: appTabsSection?.tabItems ?? [],
  });

  if (!appTabsSection) return null;

  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center justify-center gap-8 py-10 tablet:gap-16">
      <div className="flex flex-col items-center gap-3 text-center desktop:gap-4">
        <h2 className="text-heading-sm font-semibold text-primary tablet:text-heading-lg desktop-sm:text-heading-xl">
          {appTabsSection?.title}
        </h2>
        <p className="text-body-xs text-secondary tablet:text-body-md laptop:text-heading-xs">
          {appTabsSection?.subtitle}
        </p>
      </div>
      <div className="mx-auto w-full max-w-[840px]">
        <MiniAppTabsList
          tabItems={uniqueTabTitles}
          activeTab={activeTab}
          handleTabClick={handleTabClick}
        />
      </div>
      <MiniAppTabsSectionItem {...activeTab} />
    </div>
  );
};
