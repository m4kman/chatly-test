import type { FC } from 'react';

import type { UsecasesTabsListProps } from '../usecases-section.types';

import { HorizontalScrollShadowWrapper } from '@/components/horizontal-scroll-shadow-wrapper';

import { UsecaseTabItem } from './usecase-tab-item';

export const UsecasesTabsList: FC<UsecasesTabsListProps> = ({
  usecaseTabs,
  activeTabId,
  onTabClick,
}) => {
  return (
    <HorizontalScrollShadowWrapper
      hideScrollBar
      className="mx-auto w-full max-w-[1068px]"
    >
      <div className="mx-auto flex w-fit items-center gap-3 rounded-full p-2 tablet:border tablet:border-primary laptop:px-4 laptop:py-3">
        {usecaseTabs.map((usecaseTab) => (
          <UsecaseTabItem
            key={usecaseTab.id}
            usecaseTab={usecaseTab}
            activeTabId={activeTabId}
            onTabClick={onTabClick}
          />
        ))}
      </div>
    </HorizontalScrollShadowWrapper>
  );
};
