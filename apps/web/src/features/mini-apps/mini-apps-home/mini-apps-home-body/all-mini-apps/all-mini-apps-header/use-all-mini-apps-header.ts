import { useMemo } from 'react';

import { useGetFlatInfiniteMiniAppCategories } from '@/hooks/mini-apps/use-get-flat-infinite-mini-app-categories';

import { DISCOVER_TAB_ITEM } from '../../mini-apps-home-body.constants';

export const useAllMiniAppsHeader = () => {
  const categories = useGetFlatInfiniteMiniAppCategories();

  const uniqueCategories = useMemo(() => {
    return Array.from(new Set([DISCOVER_TAB_ITEM, ...categories]));
  }, [categories]);

  return {
    miniAppCategories: uniqueCategories,
  };
};
