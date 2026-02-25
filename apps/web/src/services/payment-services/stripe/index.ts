import type { PaymentServerResponse } from '@repo/libs/api-clients/payment-client';
import type {
  CheckoutToPaymentParams,
  CheckoutToPaymentResponse,
  CheckoutToTopUpParams,
  CheckoutToTopUpResponse,
  GetChurnkeyHashResponse,
  GoToStripeBillingResponse,
  SessionExpireResponse,
  SubscriptionProduct,
  TopUpProduct,
} from '@repo/types/subscription';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { UTM_PARAMS } from '@repo/constants/campaign-params';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { paymentClient } from '@repo/libs/api-clients/payment-client';
import { generateId } from '@repo/utils/generate-id';
import Cookies from 'js-cookie';

const baseURL = '/stripe/subscription';

/**
 * Fetches the list of subscription products from the payment server.
 *
 * @param {string} organizationId - Organization ID.
 * @returns {Promise<PaymentServerResponse<SubscriptionProduct[]>>} - A promise that resolves to the payment server response containing an array of subscription products.
 * @throws Will throw an error if the request fails.
 */
export const getSubscriptionsWithoutAuth = async (organizationId: string) => {
  const { data } = await paymentClient.get<
    PaymentServerResponse<SubscriptionProduct[]>
  >(
    `${baseURL}/recurring?product=${clientEnv.NEXT_PUBLIC_APP_NAME}&orgId=${organizationId}`,
    undefined,
    {
      throwOnError: true,
    }
  );
  return data;
};

export const getSubscriptionsWithAuth = async ({
  organizationId,
  headers,
}: {
  organizationId: string;
  headers: HeadersInit;
}) => {
  const { data } = await paymentClient.get<
    PaymentServerResponse<SubscriptionProduct[]>
  >(
    `${baseURL}/recurring/auth`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
        orgId: organizationId,
      },
      headers,
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const changePlanTo = async (payload: {
  priceId: string;
  orgId: string;
}) => {
  const { data } = await paymentClient.post<PaymentServerResponse<string>>(
    `${baseURL}/update/next-period`,
    {
      body: payload,
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const switchPlanImmediately = async ({
  priceId,
  orgId,
}: {
  priceId: string;
  orgId: string;
}) => {
  const { data } = await paymentClient.post<PaymentServerResponse<string>>(
    `${baseURL}/update/immediately`,
    {
      body: { priceId, orgId },
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const calculateProration = async ({
  priceId,
  orgId,
}: {
  priceId: string;
  orgId: string;
}) => {
  const { data } = await paymentClient.get<PaymentServerResponse<number>>(
    `${baseURL}/proration/${priceId}`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
        orgId,
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

/**
 * Expires a Stripe checkout session.
 *
 * @param {object} params - The parameters for expiring a checkout session.
 * @param {string} params.checkoutSessionId - The ID of the checkout session to expire.
 * @param {HeadersInit} [params.headers] - Optional headers for the request.
 * @returns A promise that resolves to the response data from the payment server.
 *
 * @throws Will throw an error if the request fails.
 */
export const expireCheckoutSession = async ({
  checkoutSessionId,
  headers,
}: {
  checkoutSessionId: string;
  headers?: HeadersInit;
}) => {
  const { data } = await paymentClient.post<
    PaymentServerResponse<SessionExpireResponse>
  >(
    `${baseURL}/session-expire`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
      },
      body: {
        checkoutSessionId,
      },
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

/**
 * Initiates a checkout process to convert it into a payment.
 *
 * @param {CheckoutToPaymentParams} args - The arguments for the function.
 * @returns {Promise<PaymentServerResponse<CheckoutToPaymentResponse>>} - The response data from the payment server.
 *
 * This function retrieves campaign and term names from cookies, if available, and sends a POST request to the payment server
 * with the necessary parameters including product name, price ID, and quantity. The campaign and term names are URL-encoded
 * if they exist.
 *
 * @throws Will throw an error if the payment server responds with an error.
 */
export const checkoutToPayment = async ({
  priceId,
  coupon = '',
  cancelRedirectSearchParams,
  device,
  firstPageView,
  country,
  toolName,
  organizationId,
}: CheckoutToPaymentParams) => {
  const campaignName = Cookies.get(UTM_PARAMS.CAMPAIGN) ?? null;
  const termName = Cookies.get(UTM_PARAMS.TERM) ?? null;
  const landingSource = Cookies.get(COOKIE_KEYS.LANDING_SOURCE) ?? null;
  const successUrl = `${window.location.origin}/${ABSOLUTE_ROUTES.SUBSCRIPTION_SUCCESS}`;
  const atcSource =
    sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE) ?? '';
  const url = new URL(window.location.href);
  const cancelSearchParams = new URLSearchParams([
    ...Array.from(url.searchParams.entries()),
    ...Object.entries(cancelRedirectSearchParams ?? {}),
  ]);

  const cancelUrl =
    url.pathname !== ABSOLUTE_ROUTES.STRIPE_REDIRECT
      ? `${url.origin}${url.pathname}?${cancelSearchParams.toString()}`
      : url.origin;

  const checkoutId = generateId();

  const { data } = await paymentClient.post<
    PaymentServerResponse<CheckoutToPaymentResponse>
  >(
    `${baseURL}/checkout`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
        priceId,
        coupon,
        successUrl,
        cancelUrl,
        orgId: organizationId,
        checkoutUuid: checkoutId,
        quantity: encodeURIComponent(1),
        device: encodeURIComponent(device),
        ...(campaignName ? { campaign: encodeURIComponent(campaignName) } : {}),
        ...(termName ? { term: encodeURIComponent(termName) } : {}),
        ...(atcSource ? { atcSource: encodeURIComponent(atcSource) } : {}),
        ...(landingSource
          ? { landingSource: encodeURIComponent(landingSource) }
          : {}),
        firstPageView: encodeURIComponent(firstPageView),
        countryCode: encodeURIComponent(country),
        toolName: encodeURIComponent(toolName),
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

/**
 * Navigates to the Stripe billing portal for the current application.
 *
 * This function sends a POST request to the billing portal endpoint of the payment server,
 * including the application name as a query parameter. It returns the response data from the server.
 *
 * @returns {Promise<PaymentServerResponse<GoToStripeBillingResponse>>} The response data from the payment server.
 *
 * @throws Will throw an error if the request fails.
 */
export const goToStripeBilling = async () => {
  const { data } = await paymentClient.post<
    PaymentServerResponse<GoToStripeBillingResponse>
  >(
    `${baseURL}/billing-portal/custom-redirect`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
        redirect: clientEnv.NEXT_PUBLIC_APP_URL,
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const getChurnkeyHash = async () => {
  const { data } = await paymentClient.get<
    PaymentServerResponse<GetChurnkeyHashResponse>
  >(`/subscription/user/churnkey-hash`, null, {
    throwOnError: true,
  });
  return data;
};

export const cancelSubscription = async () => {
  const { data } = await paymentClient.post<PaymentServerResponse<string>>(
    `${baseURL}/cancel`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const cancelUpgradeOrDowngrade = async () => {
  const { data } = await paymentClient.post<PaymentServerResponse<string>>(
    `${baseURL}/cancel/update/next-period`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
      },
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

/**
 * Fetches the list of one-time top-up products from the payment server.
 *
 * @returns {Promise<PaymentServerResponse<TopUpProduct[]>>} - A promise that resolves to the payment server response containing an array of top-up products.
 * @throws Will throw an error if the request fails.
 */
export const getTopUps = async () => {
  const { data } = await paymentClient.get<
    PaymentServerResponse<TopUpProduct[]>
  >(
    `${baseURL}/one_time?product=${clientEnv.NEXT_PUBLIC_APP_NAME}`,
    undefined,
    {
      throwOnError: true,
    }
  );
  return data;
};

/**
 * Initiates a Stripe checkout session for a one-time credits top-up purchase.
 *
 * @param {CheckoutToTopUpParams} params - The parameters for the top-up checkout.
 * @returns {Promise<PaymentServerResponse<CheckoutToTopUpResponse>>} - The response containing the Stripe checkout redirect URL.
 * @throws Will throw an error if the payment server responds with an error.
 */
export const checkoutToTopUp = async ({
  priceId,
  successUrl,
  cancelUrl,
  country,
  organizationId,
}: CheckoutToTopUpParams) => {
  const { data } = await paymentClient.post<
    PaymentServerResponse<CheckoutToTopUpResponse>
  >(
    `${baseURL}/checkout/top-up`,
    {
      params: {
        product: clientEnv.NEXT_PUBLIC_APP_NAME,
        priceId,
        successUrl,
        cancelUrl,
        quantity: encodeURIComponent(1),
        countryCode: encodeURIComponent(country),
        orgId: organizationId,
      },
    },
    {
      throwOnError: true,
    }
  );
  return data;
};
