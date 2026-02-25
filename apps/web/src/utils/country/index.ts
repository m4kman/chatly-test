import type { NextRequest, NextResponse } from 'next/server';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { HEADER_KEYS } from '@repo/constants/header-keys';

export const setCountryCookie = (
  request: NextRequest,
  response: NextResponse
) => {
  const existingCountryCode = request.cookies.get(
    COOKIE_KEYS.COUNTRY_CODE
  )?.value;
  if (existingCountryCode) return;

  const countryCode =
    request.headers.get(HEADER_KEYS.X_VERCEL_IP_COUNTRY) ?? 'US';

  response.cookies.set(COOKIE_KEYS.COUNTRY_CODE, countryCode, {
    path: '/',
    sameSite: 'lax',
  });
};
