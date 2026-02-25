import type { SubscriptionPlans } from '@repo/types/remote-config';

import type {
  RequestCookies,
  ResponseCookies,
} from 'next/dist/compiled/@edge-runtime/cookies';
import type { NextRequest } from 'next/server';
import type { RefObject } from 'react';
import type { SaveAuthTokensParams } from './token.utils';
import type { RefreshTokenResponse } from '@/services/auth-services/auth';
import { UTM_PARAMS } from '@repo/constants/campaign-params';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { HEADER_KEYS } from '@repo/constants/header-keys';
import {
  ABSOLUTE_ROUTES,
  UNPROTECTED_DYNAMIC_ROUTES,
  UNPROTECTED_ROUTES,
} from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import Cookies from 'js-cookie';
import { NextResponse } from 'next/server';
import {
  consumeImagineHash as consumeImagineHashService,
  getNewToken,
  verifyUserSession,
} from '@/services/auth-services/auth';
import { getMe } from '@/services/auth-services/user';
import { getToken } from '../common';
import { SEVEN_DAYS_IN_MS } from './token.utils';

/**
 * Saves the authentication tokens in the cookies.
 *
 * @param {SaveAuthTokensParams} params - The parameters for saving the authentication tokens including cookies, refresh token, token, and token expiration time.
 */
export const saveAuthTokens = ({
  cookies,
  ...params
}: SaveAuthTokensParams) => {
  // WARNING: Only use the Date object for setting the cookie expiration date as next.js cookies uses milliseconds for expiration and js-cookie uses number of days. This is to avoid any confusion and logical errors.
  const refreshTokenExpiresInDate = new Date(Date.now() + SEVEN_DAYS_IN_MS);
  const tokenExpiresInDate = new Date(
    Date.now() + params[COOKIE_KEYS.TOKEN_EXPIRES_IN] * 1000
  );

  if (params[COOKIE_KEYS.REFRESH_TOKEN]) {
    cookies.set(COOKIE_KEYS.REFRESH_TOKEN, params[COOKIE_KEYS.REFRESH_TOKEN], {
      expires: refreshTokenExpiresInDate,
    });
  }

  if (params[COOKIE_KEYS.TOKEN]) {
    cookies.set(COOKIE_KEYS.TOKEN, params[COOKIE_KEYS.TOKEN], {
      expires: tokenExpiresInDate,
    });

    cookies.set(
      COOKIE_KEYS.TOKEN_EXPIRES_IN,
      tokenExpiresInDate.getTime().toString(),
      {
        expires: tokenExpiresInDate,
      }
    );

    cookies.set(
      COOKIE_KEYS.IS_PASSWORD,
      params[COOKIE_KEYS.IS_PASSWORD]?.toString() ?? 'false'
    );
  }
};

/**
 * Checks if a token is expired based on its expiration time.
 *
 * @param token - The token to check for expiration.
 * @param tokenExpiresIn - The expiration time of the token.
 * @returns A boolean indicating whether the token is expired or not.
 */
const isTokenExpired = (token?: string, tokenExpiresIn?: string) => {
  if (!tokenExpiresIn || !token) return true;

  const tokenExpiresInNumber = Number(tokenExpiresIn);

  if (Number.isNaN(tokenExpiresInNumber)) return true;

  const currentTime = new Date().getTime();

  return currentTime > tokenExpiresInNumber;
};

/**
 * Refreshes the token if it has expired.
 *
 * @param {string} token - The current token.
 * @param {string} refreshToken - The refresh token.
 * @param {string} tokenExpiresIn - The expiration time of the token.
 * @returns {Promise<string | undefined>} The new token if the refresh is successful, otherwise undefined.
 * @throws {Error} If the refresh fails, an error is thrown with the cause indicating it is a refresh token error.
 */
export const refreshTokenIfExpired = async (
  token: string,
  refreshToken: string,
  tokenExpiresIn: string
) => {
  if (!isTokenExpired(token, tokenExpiresIn) || !refreshToken) return undefined;

  const res = await getNewToken(refreshToken);
  if (res.code === 'success') return res.data.result;

  throw new Error(res.error.message, {
    cause: {
      isRefreshTokenError: true,
    },
  });
};

/**
 * Removes authentication tokens from cookies.
 *
 * @param cookies - An optional object with a `delete` method for deleting cookies.
 */
export const removeAuthTokens = (cookies?: Pick<ResponseCookies, 'delete'>) => {
  const deleteCookie = cookies
    ? (name: string) => cookies?.delete?.(name)
    : (name: string) => Cookies.remove(name);

  [
    COOKIE_KEYS.TOKEN,
    COOKIE_KEYS.REFRESH_TOKEN,
    COOKIE_KEYS.TOKEN_EXPIRES_IN,
  ].forEach(deleteCookie);
};

/**
 * Checks if the given error is a refresh token error.
 *
 * @param error - The error to check.
 * @returns A boolean indicating whether the error is a refresh token error.
 */
const isRefreshTokenError = (error: unknown) => {
  return (
    error instanceof Error &&
    error.cause &&
    typeof error.cause === 'object' &&
    'isRefreshTokenError' in error.cause &&
    error.cause.isRefreshTokenError
  );
};

/**
 * Handles authentication errors and returns the appropriate response.
 *
 * @param requestUrl - The URL of the request.
 * @param requestHeaders - The headers of the request.
 * @param error - The error that occurred during authentication.
 * @returns The response to be sent back to the client.
 */
export const handleAuthenticationError = (
  requestUrl: URL,
  requestHeaders: Headers,
  error: unknown
) => {
  // Check if the current pathname partially matches one of the unprotected routes.
  if (
    UNPROTECTED_ROUTES.has(requestUrl.pathname) ||
    UNPROTECTED_DYNAMIC_ROUTES.some((route) =>
      requestUrl.pathname.includes(route)
    )
  ) {
    const response = NextResponse.next({
      headers: requestHeaders,
    });

    if (isRefreshTokenError(error)) {
      removeAuthTokens(response.cookies);
    }

    return response;
  }

  // Redirect to the authentication page by setting pathname to auth page
  const newUrl = new URL(requestUrl.href);
  newUrl.pathname = ABSOLUTE_ROUTES.AUTH;
  newUrl.searchParams.set(SEARCH_PARAM_KEYS.REDIRECT, requestUrl.href);
  const response = NextResponse.redirect(newUrl);

  // remove all the auth tokens
  removeAuthTokens(response.cookies);

  return response;
};

/**
 * Sets the UTM campaign and term cookies based on the provided search parameters.
 *
 * @param searchParams - The URLSearchParams object containing the UTM campaign and term values.
 * @param cookies - The ResponseCookies object used to set the cookies.
 */
export const setCookieForUtmParams = (
  searchParams: URLSearchParams,
  cookies: ResponseCookies
) => {
  Object.values(UTM_PARAMS).forEach((param) => {
    const value = searchParams.get(param);
    if (value) {
      const expiresDate = new Date();
      expiresDate.setMonth(expiresDate.getMonth() + 1);
      cookies.set(param, value, { expires: expiresDate });
    }
  });
};

/**
 * Sets the UTM coupon cookie based on the provided search parameters which expires 24 hrs from now.
 *
 * @param searchParams - The URLSearchParams object containing the UTM coupon value.
 * @param cookies - The ResponseCookies object used to set the cookies.
 */

export const setCookieForUtmCoupon = (
  searchParams: URLSearchParams,
  cookies: ResponseCookies
) => {
  const couponExpiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const utmCoupon = searchParams.get(SEARCH_PARAM_KEYS.UTM_COUPON);
  if (utmCoupon) {
    cookies.set(COOKIE_KEYS.UTM_COUPON, utmCoupon, {
      expires: couponExpiryDate,
    });
  }
};

/**
 * Handles a one-time token by verifying the user session, saving the authentication tokens,
 * and setting the session token in the response headers.
 *
 * @param token - The one-time token to handle.
 * @param response - The response object to set the session token in.
 * @returns void
 */
const handleOneTimeToken = async (
  token: string,
  response: NextResponse<unknown>
) => {
  const result = await verifyUserSession(token);
  saveAuthTokens({
    [COOKIE_KEYS.TOKEN]: result.sessionToken,
    [COOKIE_KEYS.REFRESH_TOKEN]: result.refreshToken,
    [COOKIE_KEYS.TOKEN_EXPIRES_IN]: result.tokenExpiresIn,
    [COOKIE_KEYS.IS_PASSWORD]: result.user.isPassword,
    cookies: response.cookies,
  });

  response.headers.set(HEADER_KEYS.TOKEN, result.sessionToken);
};

/**
 * Handles a regular token.
 *
 * @param token - The token to handle.
 * @param response - The response object.
 * @param refreshTokenResponse - The refresh token response object.
 * @returns Promise<void>
 */
const handleRegularToken = async (
  token: string,
  response: NextResponse<unknown>,
  refreshTokenResponse: RefreshTokenResponse | undefined
) => {
  await getMe({ Authorization: `Bearer ${token}` });

  if (refreshTokenResponse) {
    saveAuthTokens({
      [COOKIE_KEYS.TOKEN]: refreshTokenResponse.sessionToken,
      [COOKIE_KEYS.REFRESH_TOKEN]: refreshTokenResponse.refreshToken,
      [COOKIE_KEYS.TOKEN_EXPIRES_IN]: refreshTokenResponse.tokenExpiresIn,
      cookies: response.cookies,
    });
  }

  response.headers.set(HEADER_KEYS.TOKEN, token);
};

/**
 * Handles the verification of a token, based upon one
 *
 * @param token - The token to be verified.
 * @param isOneTimeToken - Indicates whether the token is a one-time token.
 * @param response - The response object to be handled.
 * @param refreshTokenResponse - The response object containing the refresh token, if available.
 * @returns A promise that resolves when the token verification is complete.
 */
export const handleTokenVerification = async (
  token: string,
  isOneTimeToken: boolean,
  response: NextResponse<unknown>,
  refreshTokenResponse: RefreshTokenResponse | undefined
) => {
  if (isOneTimeToken) {
    // If the token is got from the search params (One Time Token)
    await handleOneTimeToken(token, response);
  } else {
    // If the token is got from either cookies OR by refreshing the token
    await handleRegularToken(token, response, refreshTokenResponse);
  }
};

/**
 * Retrieves tokens from cookies or search parameters.
 *
 * @param cookies - The request cookies object.
 * @param searchParams - The URL search parameters object.
 * @returns An object containing the retrieved tokens and related information.
 */
export const getTokensFromCookieOrSearchParams = (
  cookies: RequestCookies,
  searchParams: URLSearchParams
) => {
  const refreshToken = cookies.get(COOKIE_KEYS.REFRESH_TOKEN)?.value ?? '';
  const tokenExpiresIn = cookies.get(COOKIE_KEYS.TOKEN_EXPIRES_IN)?.value ?? '';

  let isOneTimeToken = false;
  let token = cookies.get(COOKIE_KEYS.TOKEN)?.value ?? '';

  if (!token) {
    isOneTimeToken = true;
    token = searchParams.get(SEARCH_PARAM_KEYS.TOKEN) ?? '';
  }

  return { token, isOneTimeToken, refreshToken, tokenExpiresIn };
};

/**
 * Retrieves the bearer token from the cookies.
 *
 * @returns {string} - The bearer token in the format "Bearer {token}" if it exists, otherwise an empty string.
 */
export const getBearerToken = () => {
  const token = getToken();

  if (token) {
    return `Bearer ${token}`;
  }

  return '';
};

/**
 * Retrieve the user token only.
 *
 * @returns {string} - The bearer token of the user only.
 */

export const getUserToken = () => {
  const token = getToken();

  return token || '';
};

/**
 * Handles the restoration of the token by refreshing it if it has expired and/or logging out the user if the token is invalid.
 *
 * @param {object} params - The parameters for handling the token restoration.
 * @param {Function} params.logoutHandler - The function to be called when the user is logged out.
 * @param {RefObject<boolean>} [params.refreshRef] - Optional ref to track refresh state.
 *
 * @returns {Promise<string | undefined>} - The refreshed token if it is refreshed, otherwise undefined.
 */
export const handleTokenRestore = async ({
  logoutHandler,
  refreshRef,
}: {
  logoutHandler: () => void;
  refreshRef?: RefObject<boolean>;
}): Promise<string | undefined> => {
  const token = getToken();
  const refreshToken = Cookies.get(COOKIE_KEYS.REFRESH_TOKEN);
  const tokenExpiresIn = Cookies.get(COOKIE_KEYS.TOKEN_EXPIRES_IN);

  let refreshedToken = token;

  if ((!token || isTokenExpired(token, tokenExpiresIn)) && refreshToken) {
    if (refreshRef) refreshRef.current = true;
    try {
      const refreshTokenResponse = await refreshTokenIfExpired(
        token || '',
        refreshToken,
        tokenExpiresIn ?? ''
      );
      if (refreshTokenResponse) {
        saveAuthTokens({
          token: refreshTokenResponse.sessionToken,
          refreshToken: refreshTokenResponse.refreshToken,
          tokenExpiresIn: refreshTokenResponse.tokenExpiresIn,
          cookies: Cookies,
        });
        refreshedToken = refreshTokenResponse.sessionToken;
      } else {
        logoutHandler();
      }
    } catch {
      logoutHandler();
    } finally {
      if (refreshRef) refreshRef.current = false;
    }
  } else if (!token && !refreshToken) {
    logoutHandler();
  }

  return refreshedToken;
};

export const setCookiesForUtmPlan = (
  searchParams: URLSearchParams,
  subscriptionPlans: SubscriptionPlans[]
) => {
  const utmPlan = searchParams.get(COOKIE_KEYS.UTM_PLAN);
  if (utmPlan) {
    const subscriptionPlan = subscriptionPlans.find(
      (plan) => plan.utmPlan === utmPlan
    );
    if (subscriptionPlan) {
      Cookies.set(COOKIE_KEYS.UTM_PLAN, subscriptionPlan.utmPlan, {
        expires: subscriptionPlan.validForDays,
      });
    }
  }
};

export const consumeImagineHash = async ({
  hash,
  redirect,
  response,
}: {
  hash: string;
  redirect: string;
  request: NextRequest;
  response: NextResponse;
}) => {
  const res = await consumeImagineHashService(hash, redirect);

  if (res.code === 'success') {
    saveAuthTokens({
      [COOKIE_KEYS.TOKEN]: res.data.result.sessionToken,
      [COOKIE_KEYS.REFRESH_TOKEN]: res.data.result.refreshToken,
      [COOKIE_KEYS.TOKEN_EXPIRES_IN]: res.data.result.tokenExpiresIn,
      cookies: response.cookies,
    });
  }
};
