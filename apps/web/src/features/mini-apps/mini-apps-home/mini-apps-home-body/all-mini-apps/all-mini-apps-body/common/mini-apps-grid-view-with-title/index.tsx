import type { FC } from 'react';

import type { MiniAppCoreInfo } from '@/types/strapi/mini-apps';

import { MiniAppsGridView } from './mini-apps-grid-view';

interface MiniAppsGridViewWithTitleProps {
  miniAppLabel: string;
  miniApps: MiniAppCoreInfo[];
}

export const MiniAppsGridViewWithTitle: FC<MiniAppsGridViewWithTitleProps> = ({
  miniAppLabel,
  miniApps,
}) => {
  return (
    <div className="flex w-full flex-col items-start gap-2">
      <h2 className="py-px text-heading-xs font-medium text-primary">
        {miniAppLabel}
      </h2>
      <MiniAppsGridView miniApps={miniApps} />
    </div>
  );
};
