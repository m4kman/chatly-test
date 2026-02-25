import type { FC } from 'react';
import { Skeleton } from '@repo/ui/skeleton';

export const ChatHistoryPageSkeleton: FC = () => {
  return (
    <div className="chat-area-padding mb-2 flex size-full flex-col items-center overflow-hidden">
      <div className="flex w-full max-w-[768px] flex-col gap-10">
        <div className="flex justify-end">
          <Skeleton className="h-8 w-full max-w-56 rounded-full bg-surface" />
        </div>
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton
              // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
              key={`skeleton-top-${idx}`}
              className="h-4 w-full rounded-full bg-surface"
              style={{
                ...(idx % 2 !== 0 && {
                  maxWidth: `${100 - idx * 3}%`,
                }),
              }}
            />
          ))}
        </div>
        <div className="flex justify-end">
          <Skeleton className="h-8 w-full max-w-56 rounded-full bg-surface" />
        </div>
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton
              // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
              key={`skeleton-bottom-${idx}`}
              className="h-4 w-full rounded-full bg-surface"
              style={{
                ...(idx % 2 !== 0 && {
                  maxWidth: `${100 - idx * 3}%`,
                }),
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
