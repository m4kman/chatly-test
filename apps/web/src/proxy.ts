import type { NextRequest } from 'next/server';
import type { RefreshTokenResponse } from '@/services/auth-services/auth';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { isAuthenticatedUnallowedRoute } from '@repo/utils/url';
import { NextResponse } from 'next/server';
import {
  consumeImagineHash,
  getTokensFromCookieOrSearchParams,
  handleAuthenticationError,
  handleTokenVerification,
  refreshTokenIfExpired,
  setCookieForUtmCoupon,
  setCookieForUtmParams,
} from '@/utils/auth/token';

import { setCountryCookie } from '@/utils/country';
import { handleUtmModel } from '@/utils/utm';

export const proxy = async (request: NextRequest) => {
  const url = new URL(request.nextUrl);
  const requestHeaders = new Headers(request.headers);
  const searchParams = new URLSearchParams(url.search);

  let refreshTokenResponse: RefreshTokenResponse | undefined;
  let response = NextResponse.next({ headers: requestHeaders });

  let { token, isOneTimeToken } = getTokensFromCookieOrSearchParams(
    request.cookies,
    searchParams
  );

  const { refreshToken, tokenExpiresIn } = getTokensFromCookieOrSearchParams(
    request.cookies,
    searchParams
  );

  const imagineHash = searchParams.get(SEARCH_PARAM_KEYS.HASH);
  if (imagineHash) {
    url.searchParams.delete(SEARCH_PARAM_KEYS.HASH);
    response = NextResponse.redirect(url.toString());
    await consumeImagineHash({
      hash: imagineHash ?? '',
      redirect: url.href,
      request,
      response,
    });

    return response;
  }

  try {
    // Refresh the token if it's expired
    refreshTokenResponse = await refreshTokenIfExpired(
      token,
      refreshToken,
      tokenExpiresIn
    );

    if (refreshTokenResponse) {
      token = refreshTokenResponse.sessionToken;
      isOneTimeToken = false;
    }

    await handleTokenVerification(
      token,
      isOneTimeToken,
      response,
      refreshTokenResponse
    );

    // if successful token verification and the route is auth just redirect back to home
    if (isAuthenticatedUnallowedRoute(url.pathname)) {
      const newUrl = new URL(url.href);
      newUrl.pathname = ABSOLUTE_ROUTES.ROOT;

      const utmModel = searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);
      if (utmModel) {
        newUrl.searchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);
      }

      response = NextResponse.redirect(newUrl);
    }
  } catch (error) {
    response = handleAuthenticationError(url, requestHeaders, error);
  }

  // Handle UTM model expiration and cookie setting
  response = handleUtmModel(request, url, response);

  // Set the UTM campaign cookie if UTM_CAMPAIGN present in the search params
  setCookieForUtmParams(searchParams, response.cookies);

  // Set the UTM coupon cookie if UTM_COUPON present in the search params
  setCookieForUtmCoupon(searchParams, response.cookies);

  setCountryCookie(request, response);

  return response;
};

export const config = {
  matcher: [
    '/',
    '/auth',
    '/chat',
    '/history',
    '/chat/:id*',
    '/subscription',
    '/subscription/(.*)',
    '/stripe-redirect',
    '/subscription-success',
    '/ai-agent',
    '/models/(.*)',
    '/blog',
    '/blog/(.*)',
    '/news',
    '/news/(.*)',
    '/support',
    '/image',
    '/image/:id*',
    '/docs',
    '/docs/:id*',
    '/apps',
    '/apps/(.*)',
  ],
};
