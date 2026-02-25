import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

interface MiniAppHeroSectionSkeletonProps extends PropsWithClassName {
  isPageView: boolean;
  maxWidthClasses: string;
}

export const MiniAppHeroSectionSkeleton: FC<
  MiniAppHeroSectionSkeletonProps
> = ({ className, isPageView, maxWidthClasses }) => {
  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'flex h-[calc(var(--navbar-adjusted-height)-150px)] w-full flex-col items-start gap-4 desktop-sm:h-[calc(var(--navbar-adjusted-height)-230px)]',
          maxWidthClasses
        )}
      >
        {isPageView && (
          <>
            <Skeleton className="h-8 w-20 rounded-full bg-surface" />
            <Skeleton className="h-8 w-48 rounded-md bg-surface" />
          </>
        )}

        <div className="flex size-full flex-1 flex-col items-start gap-6">
          <div className="flex w-full flex-col items-start gap-2">
            <Skeleton className="h-8 w-64 rounded-md bg-surface tablet:h-10 desktop-sm:h-12" />
            <Skeleton className="h-5 w-full max-w-lg rounded-md bg-surface tablet:h-6" />
          </div>

          <div className="flex size-full flex-col-reverse gap-6 desktop-sm:flex-row desktop-sm:gap-12">
            <div className="flex size-full min-h-0 flex-1 flex-col gap-6 desktop-sm:w-1/2">
              <div className="flex size-full min-h-0 grid-cols-12 grid-rows-[auto_1fr] flex-col gap-4 tablet:grid">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div
                    // eslint-disable-next-line react/no-array-index-key
                    key={`form-field-${index}`}
                    className="col-span-6 flex flex-col gap-2"
                  >
                    <Skeleton className="h-5 w-24 rounded-md bg-surface" />
                    <Skeleton className="h-10 w-full rounded-md bg-surface" />
                  </div>
                ))}

                <div className="col-span-12 flex h-full min-h-0 flex-1 flex-col gap-2">
                  <Skeleton className="h-5 w-24 rounded-md bg-surface" />
                  <Skeleton className="h-full w-full flex-1 rounded-lg bg-surface" />
                </div>
              </div>
              <Skeleton className="h-14 w-full rounded-full bg-surface" />
            </div>

            <div className="hidden size-full flex-col items-start gap-1.5 desktop-sm:flex desktop-sm:w-1/2">
              <Skeleton className="h-6 w-32 rounded-md bg-surface" />
              <Skeleton className="flex size-full min-h-0 flex-1 rounded-2xl bg-surface" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
