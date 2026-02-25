'use client';

import type { FC } from 'react';
import { Skeleton } from '@repo/ui/skeleton';

export const RecentProjectSkeletonCard: FC = () => {
  return (
    <div className="flex h-[163px] w-[214px] shrink-0 flex-col gap-y-2 overflow-hidden rounded-2xl border-[1.5px] border-transparent bg-surface p-2">
      <div className="h-[108px] w-full rounded-[4px]">
        <Skeleton className="size-full bg-fill-secondary" />
      </div>

      <div className="flex w-full justify-between px-1">
        <div className="flex w-5/6 flex-col gap-1">
          <Skeleton className="h-3 w-3/4 rounded bg-fill-tertiary" />
          <Skeleton className="h-2 w-1/2 rounded bg-fill-tertiary" />
        </div>
        <Skeleton className="size-8 rounded-full bg-fill-tertiary" />
      </div>
    </div>
  );
};
