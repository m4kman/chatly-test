import type { FC } from 'react';

import { MiniAppsGridSkeleton } from '../common/all-mini-apps-body-skeleton/mini-apps-grid-skeleton';
import { MiniAppsGridViewWithTitle } from '../common/mini-apps-grid-view-with-title';
import { useSelectedMiniAppCategoryView } from './use-selected-mini-app-category-view';

interface SelectedMiniAppCategoryViewProps {
  miniAppCategoryId: number;
}

export const SelectedMiniAppCategoryView: FC<
  SelectedMiniAppCategoryViewProps
> = ({ miniAppCategoryId }) => {
  const { miniApps, isFetchingNextPage, miniAppLabel } =
    useSelectedMiniAppCategoryView(miniAppCategoryId);
  return (
    <>
      <MiniAppsGridViewWithTitle
        miniAppLabel={miniAppLabel ?? ''}
        miniApps={miniApps}
      />
      {isFetchingNextPage && <MiniAppsGridSkeleton />}
    </>
  );
};
