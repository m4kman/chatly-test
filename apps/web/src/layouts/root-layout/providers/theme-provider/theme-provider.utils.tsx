import type { ForcedThemeRoutes } from '@repo/types/remote-config';
import { matchPathname } from '@repo/utils/url';

/**
 * Check if the theme should be forced for the current route
 * @param pathname - The pathname to be checked.
 * @returns The forced theme for the current route if it exists.
 */
export const shouldForceTheme = (
  pathname: string,
  forcedThemeRoutes: ForcedThemeRoutes[]
) => {
  const route = forcedThemeRoutes.find(
    ({ pathname: routePathname, exact, dynamic }) =>
      matchPathname(pathname, routePathname, exact, dynamic)
  );
  return route?.forcedTheme;
};
