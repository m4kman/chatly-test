import type {FC} from 'react';
import {  Suspense } from 'react';

import { MiniAppsGridSkeleton } from '../../common/all-mini-apps-body-skeleton/mini-apps-grid-skeleton';
import { MiniAppsWithCategoryBody } from './mini-apps-with-category-body';
import { MiniAppsWithCategoryHeader } from './mini-apps-with-category-header';

interface MiniAppsWithCategoryProps {
  categoryLabel: string;
  categoryId: number;
}

export const MiniAppsWithCategory: FC<MiniAppsWithCategoryProps> = ({
  categoryLabel,
  categoryId,
}) => {
  return (
    <div className="flex w-full flex-col items-start gap-2">
      <MiniAppsWithCategoryHeader
        categoryLabel={categoryLabel}
        categoryId={categoryId}
      />
      <Suspense fallback={<MiniAppsGridSkeleton />}>
        <MiniAppsWithCategoryBody categoryId={categoryId} />
      </Suspense>
    </div>
  );
};
