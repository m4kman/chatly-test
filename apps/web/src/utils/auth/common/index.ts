import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import Cookies from 'js-cookie';

/**
 * Generates the authorization header for API requests.
 *
 * @param bearerToken - The bearer token used for authentication.
 * @returns The authorization header as a HeadersInit object.
 */
export const getAuthHeader = (bearerToken: string | null): HeadersInit => {
  return bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {};
};

export const getToken = () => {
  return (
    Cookies.get(COOKIE_KEYS.IMPERSONATE_USER_TOKEN) ??
    Cookies.get(COOKIE_KEYS.TOKEN) ??
    ''
  );
};

export const buildImpersonateUserPayload = (args: {
  email?: string;
  userId?: string;
  stripeCustomerId?: string;
}) => {
  if ('email' in args) {
    return {
      email: args.email,
    };
  }
  if ('userId' in args) {
    return {
      userId: args.userId,
    };
  }
  if ('stripeCustomerId' in args) {
    return {
      stripeCustomerId: args.stripeCustomerId,
    };
  }

  throw new Error('Invalid args');
};
