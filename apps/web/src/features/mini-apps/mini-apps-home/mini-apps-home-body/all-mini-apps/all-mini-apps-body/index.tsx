import type { FC } from 'react';
import { Suspense } from 'react';

import { DISCOVER_TAB_ITEM } from '../../mini-apps-home-body.constants';
import { AllMiniAppsListWithCategory } from './all-mini-apps-list-with-category';
import { AllMiniAppsBodySkeleton } from './common/all-mini-apps-body-skeleton';
import { SelectedMiniAppCategoryView } from './selected-mini-app-category-view';

interface AllMiniAppsBodyProps {
  activeTabId: number;
}

export const AllMiniAppsBody: FC<AllMiniAppsBodyProps> = ({ activeTabId }) => {
  const isDiscoverMode = activeTabId === DISCOVER_TAB_ITEM.id;

  return (
    <Suspense
      fallback={<AllMiniAppsBodySkeleton isDiscoverMode={isDiscoverMode} />}
    >
      {isDiscoverMode ? (
        <AllMiniAppsListWithCategory />
      ) : (
        <SelectedMiniAppCategoryView miniAppCategoryId={activeTabId} />
      )}
    </Suspense>
  );
};
