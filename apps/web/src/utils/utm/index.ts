import type { NextRequest } from 'next/server';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import Cookies from 'js-cookie';
import { NextResponse } from 'next/server';

const ONE_DAY_IN_MS = 86400 * 1000;

/**
 * Checks if the UTM model cookie has expired
 *
 * @param utmModelExpiry - The expiry date of the UTM model cookie
 * @returns A boolean indicating whether the UTM model cookie has expired
 */
export const isUtmModelExpired = (utmModelExpiry?: string): boolean => {
  if (!utmModelExpiry) return false;
  return new Date() > new Date(utmModelExpiry);
};

/**
 * Handles UTM model expiration check and redirection if needed
 *
 * @param request - The NextRequest object
 * @param url - The URL object from the request
 * @param response - The NextResponse object
 * @returns The updated NextResponse object
 */
export const handleUtmModel = (
  request: NextRequest,
  url: URL,
  response: NextResponse
): NextResponse => {
  const searchParams = new URLSearchParams(url.search);
  const utmModel = searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);

  if (!utmModel) return response;

  const utmModelExpiry = request.cookies.get(
    COOKIE_KEYS.UTM_MODEL_EXPIRY
  )?.value;

  if (isUtmModelExpired(utmModelExpiry)) {
    url.searchParams.delete(SEARCH_PARAM_KEYS.UTM_MODEL);
    const newUrl = new URL(url.href);
    newUrl.pathname = ABSOLUTE_ROUTES.ROOT;
    return NextResponse.redirect(newUrl);
  }

  if (!utmModelExpiry) {
    const expiryDate = new Date(Date.now() + ONE_DAY_IN_MS);
    response.cookies.set(
      COOKIE_KEYS.UTM_MODEL_EXPIRY,
      expiryDate.toISOString()
    );
  }

  return response;
};

export const getUtmPlan = () => {
  const utmPlan = Cookies.get(COOKIE_KEYS.UTM_PLAN);
  return { isUtmPlanBasic: utmPlan === 'Basic' };
};
