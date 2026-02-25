import { useGetMiniAppsSuspenseInfiniteQuery } from '@/hooks/mini-apps/use-get-mini-apps-infinite-query';

import { MiniAppsGridView } from '../../../common/mini-apps-grid-view-with-title/mini-apps-grid-view';

export const MiniAppsWithCategoryBody = ({
  categoryId,
}: {
  categoryId: number;
}) => {
  const { data: miniApps } = useGetMiniAppsSuspenseInfiniteQuery(categoryId);

  return <MiniAppsGridView miniApps={miniApps.slice(0, 4) ?? []} />;
};
