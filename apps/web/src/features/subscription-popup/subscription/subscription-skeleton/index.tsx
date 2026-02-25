import type { FC } from 'react';
import { Skeleton } from '@repo/ui/skeleton';

export const SubscriptionSkeleton: FC<{ numberOfPlans: number }> = ({
  numberOfPlans,
}) => {
  return (
    <div className="flex w-full max-w-[992px] flex-col items-center gap-6 tablet:gap-8 desktop:gap-12">
      <div className="flex w-full flex-col items-center gap-6">
        <Skeleton className="h-14 w-64 bg-fill-tertiary" />
        <Skeleton className="h-8 w-[80%] bg-fill-tertiary" />
      </div>
      <div className="grid w-full grid-cols-1 place-items-center gap-6 desktop:max-w-full desktop:grid-cols-3">
        {Array.from({ length: numberOfPlans }).map((_, index) => (
          <div
            // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
            key={`skeleton-${index}`}
            className="flex w-full max-w-[508px] flex-col gap-6 rounded-2xl bg-fill-secondary p-6"
          >
            <div className="flex flex-col gap-4">
              <Skeleton className="h-7 w-[104px] bg-fill-tertiary" />
              <Skeleton className="h-11 w-[71px] bg-fill-tertiary" />
              <Skeleton className="h-6 w-[116px] bg-fill-tertiary" />
            </div>
            <Skeleton className="h-14 w-full rounded-full bg-fill-tertiary" />
            <Skeleton className="h-8 w-full rounded-full bg-fill-tertiary" />
          </div>
        ))}
      </div>
    </div>
  );
};
