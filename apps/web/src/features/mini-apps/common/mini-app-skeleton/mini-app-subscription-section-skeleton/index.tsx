import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppSubscriptionSectionSkeleton: FC<PropsWithClassName> = ({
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
      <div className="flex w-full flex-col gap-4 tablet:flex-row tablet:justify-center">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={`subscription-card-${index}`}
            className="flex h-96 w-full flex-col items-center justify-between gap-2 rounded-2xl bg-surface/30 p-4 tablet:max-w-[400px]"
          >
            <div className="flex w-full flex-col items-start gap-2">
              <Skeleton className="h-5 w-24 rounded-md bg-surface" />
              <Skeleton className="h-10 w-full rounded-md bg-surface" />
            </div>
            <Skeleton className="h-10 w-full rounded-full bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
};
