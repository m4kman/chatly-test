import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppGenerationStepsSkeleton: FC<PropsWithClassName> = ({
  className,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-start gap-6 desktop-sm:gap-4',
        className
      )}
    >
      <Skeleton className="h-6 w-48 rounded-md bg-surface" />
      <div className="grid w-full grid-cols-1 gap-8 desktop-sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={`generation-step-${index}`}
            className="flex flex-col items-start gap-4"
          >
            <div className="aspect-343/212 w-full rounded-2xl border border-primary bg-surface/30 p-3">
              <Skeleton className="size-full rounded-2xl bg-surface" />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              <Skeleton className="h-7 w-3/4 rounded-md bg-surface" />
              <Skeleton className="h-6 w-full rounded-md bg-surface" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
