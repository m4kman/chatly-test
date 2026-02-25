import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { RelatedMiniAppsGrid } from './related-mini-apps-grid';
import { useMiniAppExploreRelatedAppsSection } from './use-mini-app-explore-related-apps-section';

export const MiniAppExploreRelatedAppsSection: FC<PropsWithClassName> = ({
  className,
}) => {
  const { miniApps } = useMiniAppExploreRelatedAppsSection();

  if (miniApps.length === 0) return null;

  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[1168px] flex-col items-start gap-4',
        className
      )}
    >
      <h2 className="text-heading-xs font-medium text-primary">More Apps</h2>
      <RelatedMiniAppsGrid miniApps={miniApps} />
    </div>
  );
};
