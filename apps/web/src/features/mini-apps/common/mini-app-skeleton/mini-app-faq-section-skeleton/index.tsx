import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppFaqSectionSkeleton: FC<PropsWithClassName> = ({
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
        <Skeleton className="h-10 w-3/4 rounded-md bg-surface tablet:max-w-lg" />
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <Skeleton className="h-5 w-full max-w-2xl rounded-md bg-surface" />
          <Skeleton className="h-5 w-full max-w-lg rounded-md bg-surface" />
        </div>
      </div>
      <div className="flex w-full flex-col gap-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <Skeleton
            // eslint-disable-next-line react/no-array-index-key
            key={`faq-${index}`}
            className="h-10 w-full rounded-lg bg-surface"
          />
        ))}
      </div>
    </div>
  );
};
