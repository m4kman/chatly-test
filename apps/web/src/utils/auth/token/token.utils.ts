import type { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import type { ResponseCookies } from 'next/dist/compiled/@edge-runtime/cookies';

export const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;

export interface SaveAuthTokensParams {
  [COOKIE_KEYS.TOKEN]: string;
  [COOKIE_KEYS.REFRESH_TOKEN]: string;
  [COOKIE_KEYS.TOKEN_EXPIRES_IN]: number;
  [COOKIE_KEYS.IS_PASSWORD]?: boolean;
  cookies: Pick<ResponseCookies, 'set'> | Cookies.CookiesStatic<string>;
}
