import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { useGetMiniAppsInfiniteQuery } from '@/hooks/mini-apps/use-get-mini-apps-infinite-query';

export const useMiniAppExploreRelatedAppsSection = () => {
  const pathname = usePathname();

  const {
    category: { id: categoryId },
  } = useMiniAppContext();

  const { data } = useGetMiniAppsInfiniteQuery({ categoryId, pageSize: 10 });

  const filteredMiniApps = useMemo(() => {
    return data?.filter((miniApp) => !pathname.includes(miniApp.slug));
  }, [data, pathname]);

  return {
    miniApps: filteredMiniApps?.slice(0, 6) ?? [],
  };
};
