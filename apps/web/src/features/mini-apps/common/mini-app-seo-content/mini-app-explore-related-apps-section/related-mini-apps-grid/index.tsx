import type { FC } from 'react';

import type { MiniAppCoreInfo } from '@/types/strapi/mini-apps';
import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { MiniAppCardItem } from '@/features/mini-apps/mini-apps-home/mini-apps-home-body/all-mini-apps/all-mini-apps-body/common/mini-apps-grid-view-with-title/mini-apps-grid-view/mini-app-card-item';

interface RelatedMiniAppsGridProps {
  miniApps: MiniAppCoreInfo[];
}
export const RelatedMiniAppsGrid: FC<RelatedMiniAppsGridProps> = ({
  miniApps,
}) => {
  const { miniAppViewMode } = useMiniAppContext();

  return (
    <div className="grid w-full grid-cols-1 gap-x-3 gap-y-2 tablet:grid-cols-2">
      {miniApps.map((app) => (
        <MiniAppCardItem
          key={app.id}
          {...app}
          replace={miniAppViewMode === MINI_APP_VIEW_MODE.SHEET}
        />
      ))}
    </div>
  );
};
