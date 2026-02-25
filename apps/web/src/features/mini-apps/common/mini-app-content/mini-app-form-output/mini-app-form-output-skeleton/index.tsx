import type { FC } from 'react';

import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppFormOutputSkeleton: FC = () => {
  return (
    <div className="flex size-full flex-col gap-4">
      <div className="size-full flex-1">
        <div className="relative flex flex-col gap-2">
          <div className="absolute inset-0 z-10 size-full bg-linear-to-tl from-[rgb(var(--bg-fill-variant))] to-transparent" />
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className="h-4 w-full bg-surface dark:bg-fill-secondary"
            />
          ))}
        </div>
      </div>
      <hr className="w-full border-primary" />
      <div className="flex w-full items-center justify-end">
        <Skeleton className="h-10 w-full max-w-[195px] rounded-full bg-surface dark:bg-fill-secondary" />
      </div>
    </div>
  );
};
