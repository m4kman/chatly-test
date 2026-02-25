import type { FC } from 'react';
import { Skeleton } from '@repo/ui/skeleton';

export const ModelCardsCarouselSkeleton: FC = () => {
  return (
    <div className="flex w-screen gap-4 overflow-hidden">
      {Array.from({ length: 5 }).map((_, index) => (
        <Skeleton
          // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
          key={`skeleton-${index}`}
          className="h-[266px] w-[298px] shrink-0 rounded-[10px] bg-surface-secondary laptop:h-[348px] laptop:w-[447px] laptop:rounded-[15px] desktop-sm:h-[380px] desktop-sm:w-[488px] desktop-sm:rounded-2xl"
        />
      ))}
    </div>
  );
};
