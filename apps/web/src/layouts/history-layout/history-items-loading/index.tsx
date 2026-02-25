import { Separator } from '@repo/ui/separator';

import { Skeleton } from '@repo/ui/skeleton';
import * as React from 'react';

import { LOADING_ITEMS } from '../history-layout.constants';

export const HistoryItemsLoading = () => {
  return (
    <div>
      {LOADING_ITEMS.map((id) => (
        <React.Fragment key={id}>
          <div className="flex flex-col gap-1 p-3">
            <Skeleton className="h-4 w-36 bg-surface-secondary" />
            <Skeleton className="h-4 w-full bg-surface-secondary" />
          </div>

          <Separator className="my-1 bg-fill" orientation="horizontal" />
        </React.Fragment>
      ))}
    </div>
  );
};
