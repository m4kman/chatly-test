import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppsTabsSectionSkeleton: FC<PropsWithClassName> = ({
  className,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center gap-8 py-10 tablet:gap-16',
        className
      )}
    >
      <div className="flex w-full flex-col items-center gap-3 text-center desktop:gap-4">
        <Skeleton className="h-10 w-1/2 rounded-md bg-surface" />
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <Skeleton className="h-5 w-full max-w-xl rounded-md bg-surface" />
          <Skeleton className="h-5 w-full max-w-lg rounded-md bg-surface" />
        </div>
      </div>
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton
            // eslint-disable-next-line react/no-array-index-key
            key={`tab-${index}`}
            className="h-10 w-32 rounded-full bg-surface"
          />
        ))}
      </div>
      <Skeleton className="h-60 w-full rounded-2xl bg-surface" />
    </div>
  );
};
