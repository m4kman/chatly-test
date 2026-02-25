import type {FC} from 'react';

import { LinkButton } from '@/components/link-button';
import { useMiniAppCategoryQueryState } from '@/hooks/mini-apps/use-mini-app-category-query-state';

interface MiniAppsWithCategoryHeaderProps {
  categoryLabel: string;
  categoryId: number;
}

export const MiniAppsWithCategoryHeader: FC<
  MiniAppsWithCategoryHeaderProps
> = ({ categoryLabel, categoryId }) => {
  const [, setMiniAppCategoryId] = useMiniAppCategoryQueryState();
  return (
    <div className="flex w-full items-center justify-between gap-2">
      <h2 className="py-px text-heading-xs font-medium text-primary">
        {categoryLabel}
      </h2>
      <LinkButton
        variant="secondary"
        size="sm"
        onClick={() => setMiniAppCategoryId(categoryId)}
      >
        See All
      </LinkButton>
    </div>
  );
};
