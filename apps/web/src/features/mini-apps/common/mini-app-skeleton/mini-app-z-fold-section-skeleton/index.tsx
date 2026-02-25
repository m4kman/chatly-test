import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppZFoldSectionSkeleton: FC<PropsWithClassName> = ({
  className,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center gap-16 pt-20 pb-10 tablet:gap-32',
        className
      )}
    >
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          // eslint-disable-next-line react/no-array-index-key
          key={`z-fold-${index}`}
          className={cn(
            'flex w-full flex-col-reverse items-center justify-between gap-4 tablet:gap-16 desktop-sm:flex-row',
            {
              'desktop-sm:flex-row-reverse': index % 2 === 0,
            }
          )}
        >
          <div className="flex w-full flex-col items-start gap-3 tablet:gap-6 desktop-sm:w-1/2">
            <Skeleton className="h-10 w-full max-w-[75%] rounded-md bg-surface" />
            <div className="flex w-full flex-col gap-1">
              <Skeleton className="h-5 w-full rounded-md bg-surface" />
              <Skeleton className="h-5 w-[85%] rounded-md bg-surface" />
              <Skeleton className="h-5 w-[80%] rounded-md bg-surface" />
              <Skeleton className="h-5 w-3/4 rounded-md bg-surface" />
              <Skeleton className="h-5 w-2/4 rounded-md bg-surface" />
            </div>
            <Skeleton className="h-10 w-full max-w-[180px] rounded-md bg-surface tablet:h-12" />
          </div>
          <Skeleton className="aspect-486/312 w-full rounded-2xl bg-surface desktop-sm:w-1/2" />
        </div>
      ))}
    </div>
  );
};
