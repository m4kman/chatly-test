import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import Cookies from 'js-cookie';

export const getDefaultHeaders = (): HeadersInit => {
  const headers: HeadersInit = {};
  const token =
    Cookies.get(COOKIE_KEYS.IMPERSONATE_USER_TOKEN) ??
    Cookies.get(COOKIE_KEYS.TOKEN);

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};
