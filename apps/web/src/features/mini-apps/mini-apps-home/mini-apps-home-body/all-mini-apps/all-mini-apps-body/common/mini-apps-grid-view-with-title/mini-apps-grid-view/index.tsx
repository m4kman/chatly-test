import type { FC } from 'react';

import type { MiniAppCoreInfo } from '@/types/strapi/mini-apps';

import { MiniAppCardItem } from './mini-app-card-item';

interface MiniAppsGridViewProps {
  miniApps: MiniAppCoreInfo[];
}

export const MiniAppsGridView: FC<MiniAppsGridViewProps> = ({ miniApps }) => {
  if (miniApps.length === 0) {
    return (
      <p className="text-body-sm text-secondary">
        No apps found for this category
      </p>
    );
  }

  return (
    <div className="grid w-full grid-cols-1 gap-x-3 gap-y-2 tablet:grid-cols-2">
      {miniApps.map((app) => (
        <MiniAppCardItem key={app.id} {...app} />
      ))}
    </div>
  );
};
