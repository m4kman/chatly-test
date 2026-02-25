import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppTestimonialsSectionSkeleton: FC<PropsWithClassName> = ({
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
      <div className="flex w-full flex-wrap justify-center gap-5">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={`testimonial-${index}`}
            className="flex w-full flex-col items-start gap-4 rounded-xl border border-secondary bg-surface/30 p-4 tablet:w-[calc(50%-20px)] desktop-sm:w-[calc(33.33%-20px)]"
          >
            <div className="flex w-full items-center gap-2">
              {Array.from({ length: 5 }).map((__, rating_star_index) => (
                <Skeleton
                  // eslint-disable-next-line react/no-array-index-key
                  key={`testimonial-${index}-rating-star-${rating_star_index}`}
                  className="size-6 bg-surface"
                />
              ))}
            </div>
            <div className="flex w-full flex-col gap-1">
              <Skeleton className="h-5 w-full rounded-md bg-surface" />
              <Skeleton className="h-5 w-3/4 rounded-md bg-surface" />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Skeleton className="size-10 rounded-full bg-surface" />
              <Skeleton className="h-5 w-24 rounded-md bg-surface" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
