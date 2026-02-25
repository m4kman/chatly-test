import type { PageName } from '@repo/constants/analytic-events/page-name';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';

export const handleCategoryPagesPath = ({
  path,
  baseRoute,
  pageName,
}: {
  path: string;
  baseRoute: string;
  pageName: PageName;
}) => {
  const pathSlug = path.split('/').pop() ?? '';

  if (path !== baseRoute && pathSlug !== pageName) {
    sessionStorage.setItem(ANALYTICS_SESSION_STORAGE_KEYS.SLUG, pathSlug);
    return;
  }
  sessionStorage.removeItem(ANALYTICS_SESSION_STORAGE_KEYS.SLUG);
};
