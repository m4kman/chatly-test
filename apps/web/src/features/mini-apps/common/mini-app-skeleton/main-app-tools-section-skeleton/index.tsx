import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MainAppToolsSectionSkeleton: FC<PropsWithClassName> = ({
  className,
}) => {
  return (
    <div className={cn('flex w-full flex-col items-start gap-4', className)}>
      <Skeleton className="h-6 w-full max-w-48 rounded-md bg-surface" />
      <div className="grid w-full grid-cols-2 gap-4 tablet:grid-cols-4 desktop-sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={`main-app-tool-${index}`}
            className="relative flex h-[164px] flex-col overflow-hidden rounded-xl border border-primary bg-surface/30 tablet:h-[168px] tablet:w-full desktop-sm:h-[130px] desktop-sm:flex-row"
          >
            <div className="flex w-full flex-col items-start justify-between gap-2 p-4">
              <Skeleton className="size-[18px] rounded-lg bg-surface" />
              <Skeleton className="h-6 w-1/2 rounded-md bg-surface" />
            </div>
            <div className="absolute right-0 bottom-0">
              <Skeleton className="aspect-square w-[100px] bg-surface desktop-sm:w-[130px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
