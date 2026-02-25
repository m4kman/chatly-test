import type { FC } from 'react';

import { Skeleton } from '@repo/ui/skeleton';

import { MiniAppsGridSkeleton } from './mini-apps-grid-skeleton';

interface AllMiniAppsBodySkeletonProps {
  isDiscoverMode: boolean;
}

export const AllMiniAppsBodySkeleton: FC<AllMiniAppsBodySkeletonProps> = ({
  isDiscoverMode,
}) => {
  return (
    <div className="flex w-full max-w-[816px] flex-col items-start gap-8">
      {Array.from({ length: isDiscoverMode ? 3 : 1 }).map((_, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={index} className="flex w-full flex-col items-start gap-2">
          <div className="flex w-full items-center justify-between gap-2">
            <Skeleton className="h-8 w-32 rounded-lg bg-surface" />
            {isDiscoverMode && (
              <Skeleton className="h-5 w-12 rounded-lg bg-surface" />
            )}
          </div>
          <MiniAppsGridSkeleton />
        </div>
      ))}
    </div>
  );
};
