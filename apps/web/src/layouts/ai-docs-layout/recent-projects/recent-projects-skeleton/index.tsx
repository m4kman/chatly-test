'use client';

import type { FC } from 'react';

import { RecentProjectSkeletonCard } from '../recent-projects-skeleton-card';

export const RecentProjectsSkeleton: FC = () => {
  return (
    <div className="flex w-full flex-col gap-4 pb-6">
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 15 }).map((_, idx) => (
            <RecentProjectSkeletonCard
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
            />
          ))}
        </div>
        <div className="absolute top-0 -right-1 z-10 h-full w-10 bg-linear-to-l from-[rgb(var(--bg-primary))] to-transparent" />
      </div>
    </div>
  );
};
