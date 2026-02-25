import { useMemo } from 'react';

import { useGetMiniAppsCategoriesSuspenseQuery } from '../use-get-mini-apps-categories-suspense-query';

export const useGetFlatInfiniteMiniAppCategories = () => {
  const { data } = useGetMiniAppsCategoriesSuspenseQuery();

  return useMemo(() => data?.data, [data]);
};
