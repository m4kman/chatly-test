import { Skeleton } from '@repo/ui/skeleton';

export const BlogsSkeleton = () => {
  return Array.from({ length: 3 }).map((_, index) => (
    <Skeleton
      // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
      key={`blogs-skeleton-${index}`}
      className="h-full min-h-[400px] w-[343px] gap-2 rounded-2xl bg-fill-secondary tablet:w-[328px] laptop:w-[265px] desktop:w-[373px]"
    />
  ));
};
