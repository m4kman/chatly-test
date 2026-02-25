import type { QueryParam } from '@repo/types/params';
import { UTM_PARAMS } from '@repo/constants/campaign-params';
import { FeatureList } from '@repo/constants/features';
import {
  ABSOLUTE_ROUTES,
  AUTHENTICATED_UNALLOWED_DYNAMIC_ROUTES,
  AUTHENTICATED_UNALLOWED_ROUTES,
  MAIN_APP_ROUTES,
} from '@repo/constants/routes';
import { FEATURE_ROUTES } from '@repo/constants/sidebar';
import { clientEnv } from '@repo/env/client';
import { typedObjectEntries } from '@repo/utils/object';

import Cookies from 'js-cookie';

/**
 * Check if the given URL is valid
 * @param url {string} - The URL to check
 * @returns {boolean} - Whether the URL is valid or not
 * @example isValidUrl('https://google.com') => true
 * @example isValidUrl('google') => false
 */
export const isValidUrl = (url: string): boolean => {
  try {
    const object = new URL(url);
    return object != null;
  } catch {
    return false;
  }
};

/**
 * Matches a given pathname against a target path.
 *
 * @param pathname - The pathname to be matched.
 * @param targetPath - The target path to match against.
 * @param exact - A boolean indicating whether the match should be exact (default is true).
 * @param dynamic - A boolean indicating whether the target path is dynamic (default is false).
 * @returns A boolean indicating whether the pathname matches the target path.
 */
export const matchPathname = (
  pathname: string,
  targetPath: string,
  exact = true,
  dynamic = false
): boolean => {
  if (dynamic) {
    return pathname.includes(targetPath);
  }

  if (exact) {
    return pathname === targetPath;
  }

  return pathname.startsWith(targetPath);
};

/**
 * Generate URL with query params
 * @param path - URL path
 * @param params - Query params
 * @param includeOrigin - Determines whether to include the next public app url or not (default is false)
 * @returns URL with query params
 */
export const getURLWithParams = (
  path: string,
  params: QueryParam = {},
  includeOrigin = false
): string => {
  const url = new URL(path, clientEnv.NEXT_PUBLIC_APP_URL);

  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === 'object') {
      url.searchParams.append(key, JSON.stringify(value));
    } else {
      url.searchParams.append(key, value);
    }
  });

  return includeOrigin
    ? url.href
    : url.href.replace(clientEnv.NEXT_PUBLIC_APP_URL, '');
};

const QUERY_PARAMS = [UTM_PARAMS.TERM, UTM_PARAMS.CAMPAIGN];

/**
 * Saves the URL search parameters to cookies.
 *
 * @param searchParams - The URL search parameters to be saved.
 */
export const saveURLSearchParams = (searchParams: URLSearchParams) => {
  QUERY_PARAMS.forEach((queryParamKey) => {
    const queryParamVal = searchParams.get(queryParamKey);
    if (queryParamVal) {
      Cookies.set(queryParamKey, queryParamVal, { expires: 30 });
    }
  });
};

/**
 * Checks if the given pathname matches any route in the provided routes array.
 * @param params
 * @param params.routes -  An array of route objects, where each object contains:
 *   - `route` (string): The route pattern to match.
 *   - `exact` (boolean, optional): Whether the match should be exact (default is false)
 * @param params.pathname - The pathname to check against the routes.
 * @returns `true` if the pathname matches any route, otherwise `false`.
 */
export const isMatchingRoute = ({
  routes,
  pathname,
}: {
  routes: Array<{ route: string; exact?: boolean }>;
  pathname: string;
}): boolean => {
  return routes.some(({ route, exact }) =>
    matchPathname(pathname, route, exact)
  );
};

/**
 * Get the current feature based on the pathname
 * @param pathnameProp - The pathname to get the current feature from
 * @returns The current feature
 */
export const getCurrentFeature = (pathnameProp: string): FeatureList => {
  const matchedFeature = typedObjectEntries(FEATURE_ROUTES).find(([_, route]) =>
    matchPathname(pathnameProp, route, false)
  );

  return matchedFeature ? matchedFeature[0] : FeatureList.AI_CHAT;
};

/**
 * Check if the given route is authenticated and unallowed
 * @param route - The route to check
 * @returns Whether the route is authenticated and unallowed
 */
export const isAuthenticatedUnallowedRoute = (route: string): boolean => {
  return (
    AUTHENTICATED_UNALLOWED_ROUTES.has(route) ||
    AUTHENTICATED_UNALLOWED_DYNAMIC_ROUTES.some((unallowedRoute) =>
      route.includes(unallowedRoute)
    )
  );
};

export const isLandingPageRoute = (route: string): boolean => {
  return !(
    MAIN_APP_ROUTES.some((mainAppRoute) => route.includes(mainAppRoute)) ||
    route === ABSOLUTE_ROUTES.ROOT
  );
};

/**
 * Get the site name from the given URL
 * @param url - The URL to get the site name from
 * @returns The site name
 */
export const getSiteNameFromUrl = (url: string): string => {
  return url.replace(/.+\/\/|www.|\..+/g, '') || '';
};

export const isMainAppRoute = (route: string) => {
  return (
    MAIN_APP_ROUTES.some((mainAppRoute) => route.includes(mainAppRoute)) ||
    route === ABSOLUTE_ROUTES.ROOT
  );
};

export const isFullUrl = (url: string) => {
  return url.startsWith('https://');
};
