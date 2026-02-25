import type {
  HandleAuthRedirectArgs,
  NavigateToSignInWithStripeRedirectArgs,
} from './navigation.types';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';

import { clientEnv } from '@repo/env/client';

import { AUTH_SLUGS } from '@/constants/auth';

/**
 * Handles the authentication redirect.
 *
 * @param {HandleAuthRedirectArgs} options - The options for the authentication redirect.
 * @param {string} options.email - The email for the redirect.
 * @param {boolean} options.isCompleteRedirectUrl - Indicates if the redirect URL is complete.
 * @param {string} options.open - The open parameter for the redirect.
 * @param {string} options.redirect - The redirect URL.
 * @param {string} options.slug - The slug for the redirect URL.
 */
export const handleAuthRedirect = ({
  email = '',
  isCompleteRedirectUrl = false,
  open = undefined,
  redirect = '',
  slug,
}: HandleAuthRedirectArgs) => {
  const url = new URL(
    `${clientEnv.NEXT_PUBLIC_VYRO_AUTH_FRONTEND_URL}/${slug}`
  );

  const redirectUrl = isCompleteRedirectUrl
    ? redirect
    : new URL(redirect || window.location.pathname, window.location.origin);

  url.searchParams.append(SEARCH_PARAM_KEYS.REDIRECT, redirectUrl.toString());
  url.searchParams.append(
    SEARCH_PARAM_KEYS.PRODUCT,
    clientEnv.NEXT_PUBLIC_APP_NAME.toLowerCase()
  );

  if (open) {
    url.searchParams.append(SEARCH_PARAM_KEYS.OPEN, open);
  }

  if (email) {
    url.searchParams.append(SEARCH_PARAM_KEYS.EMAIL, email);
  }

  const currentURL = new URL(window.location.href);
  const utmModel = currentURL.searchParams.get(SEARCH_PARAM_KEYS.UTM_MODEL);
  if (utmModel) {
    url.searchParams.set(SEARCH_PARAM_KEYS.UTM_MODEL, utmModel);
  }

  // Set the redirect parameter with the enhanced URL
  url.searchParams.append(SEARCH_PARAM_KEYS.REDIRECT, url.toString());

  window.location.href = url.toString();
};

/**
 * Navigates to the sign-in page with a Stripe redirect.
 *
 * @param {NavigateToSignInWithStripeRedirectArgs} args - The arguments for navigating to the sign-in page with a Stripe redirect.
 * @param {string} args.priceId - The ID of the price.
 * @param {number} args.quantity - The quantity.
 * @returns {void}
 */
export const navigateToSignInWithStripeRedirect = ({
  priceId,
  quantity,
  couponCode,
}: NavigateToSignInWithStripeRedirectArgs): void => {
  sessionStorage.setItem(
    SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT,
    'true'
  );
  const redirectUrl = new URL(
    ABSOLUTE_ROUTES.STRIPE_REDIRECT,
    window.location.origin
  );

  const encodedPriceId = encodeURIComponent(priceId);
  const encodedQuantity = encodeURIComponent(quantity.toString());

  redirectUrl.searchParams.append(SEARCH_PARAM_KEYS.PRICE_ID, encodedPriceId);
  redirectUrl.searchParams.append(SEARCH_PARAM_KEYS.QUANTITY, encodedQuantity);
  if (couponCode) {
    const encodedCouponCode = encodeURIComponent(couponCode);
    redirectUrl.searchParams.append(
      SEARCH_PARAM_KEYS.COUPON,
      encodedCouponCode
    );
  }

  handleAuthRedirect({
    slug: AUTH_SLUGS.SIGN_IN,
    redirect: redirectUrl.toString(),
  });
};
