import { Skeleton } from '@repo/ui/skeleton';

export const MiniAppSheetHeaderSkeleton = () => {
  return (
    <div className="flex w-full items-center justify-between gap-8 p-4 tablet:p-0">
      <Skeleton className="h-8 w-48 rounded-md bg-surface" />
      <Skeleton className="size-8 rounded-full bg-surface tablet:w-16" />
    </div>
  );
};
