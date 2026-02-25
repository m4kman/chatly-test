import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppsGridSkeleton = () => {
  return (
    <div className="grid w-full grid-cols-1 gap-x-3 gap-y-2 tablet:grid-cols-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className="flex w-full items-center justify-between gap-4 rounded-2xl bg-surface/30 p-3.5"
        >
          <div className="flex w-full items-center gap-2.5">
            <Skeleton className="size-9 rounded-full bg-surface" />
            <div className="flex flex-1 flex-col gap-1">
              <Skeleton className="h-5 w-24 rounded-md bg-surface" />
              <Skeleton className="h-5 w-full rounded-md bg-surface" />
            </div>
          </div>
          <Skeleton className="size-3 rounded-md bg-surface" />
        </div>
      ))}
    </div>
  );
};
