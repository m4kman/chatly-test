import type { FC } from 'react';
import { Skeleton } from '@repo/ui/skeleton';

export const DocsTemplatesItemsSkeleton: FC = () => {
  return Array.from({ length: 3 }).map((_, index) => (
    <Skeleton
      // eslint-disable-next-line react/no-array-index-key -- Static skeleton placeholders that never reorder
      key={`docs-template-skeleton-${index}`}
      className="aspect-3/4 h-full w-full rounded-lg bg-surface-secondary"
    />
  ));
};
