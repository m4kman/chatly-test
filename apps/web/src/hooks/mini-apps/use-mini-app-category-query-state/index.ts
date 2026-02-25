import { parseAsInteger, useQueryState } from 'nuqs';

import {
  DISCOVER_TAB_ITEM,
  MINI_APPS_SEARCH_PARAM_KEYS,
} from '@/features/mini-apps/mini-apps-home/mini-apps-home-body/mini-apps-home-body.constants';

export const useMiniAppCategoryQueryState = () => {
  return useQueryState(
    MINI_APPS_SEARCH_PARAM_KEYS.MINI_APP_CATEGORY_ID,
    parseAsInteger.withDefault(DISCOVER_TAB_ITEM.id)
  );
};
