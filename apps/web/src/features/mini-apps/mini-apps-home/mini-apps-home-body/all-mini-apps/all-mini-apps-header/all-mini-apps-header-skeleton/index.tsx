import { Skeleton } from '@repo/ui/skeleton';

export const AllMiniAppsHeaderSkeleton = () => {
  return (
    <div className="flex gap-3">
      {Array.from({ length: 3 }).map((_, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Skeleton key={index} className="h-8 w-24 rounded-full bg-surface" />
      ))}
    </div>
  );
};
