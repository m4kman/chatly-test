import type { CheckoutToPaymentParams } from '@repo/types/subscription';
import type { GetSubscriptionsParams } from './subscription-hooks.types';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { ONE_HOUR_IN_MS } from '@repo/constants/time';
import { getCurrentFeature } from '@repo/utils/url';
import { useMutation, useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { usePathname } from 'next/navigation';
import { useHistoryContext } from '@/contexts/history-context';
import {
  calculateProration,
  cancelSubscription,
  cancelUpgradeOrDowngrade,
  changePlanTo,
  checkoutToPayment,
  checkoutToTopUp,
  expireCheckoutSession,
  getChurnkeyHash,
  getSubscriptionsWithAuth,
  getSubscriptionsWithoutAuth,
  getTopUps,
  goToStripeBilling,
  switchPlanImmediately,
} from '@/services/payment-services/stripe';
import { useOrganizationStore } from '@/stores/organization-store';

import { useUserStoreContext } from '@/stores/user-store';
import { getBearerToken } from '@/utils/auth/token';
import { transformAndGroupSubscriptionData } from '@/utils/subscription';
import { SubscriptionQueryKeysEnum } from './query-keys';

/**
 * Custom hook to fetch subscription data using a query.
 *
 * This hook utilizes the `useQuery` hook to fetch subscription data from the server.
 * It uses the `SubscriptionQueryKeysEnum.SUBSCRIPTION_PRODUCT` as the query key and
 * the `getSubscriptions` function to fetch the data. The response is then modified
 * using the `transformAndSortSubscriptionData` function before being returned.
 *
 * @returns {QueryObserverResult} The result of the query, including the subscription data.
 */
export const useGetSubscriptionsWithoutAuth = ({
  organizationId,
  enabled,
}: GetSubscriptionsParams) =>
  useQuery({
    queryKey: [SubscriptionQueryKeysEnum.SUBSCRIPTION_PRODUCT],
    queryFn: async () => {
      const response = await getSubscriptionsWithoutAuth(organizationId);
      return response;
    },
    select: (data) => transformAndGroupSubscriptionData(data),
    staleTime: ONE_HOUR_IN_MS,
    enabled,
  });

export const useGetSubscriptionsWithAuth = ({
  organizationId,
  enabled,
}: GetSubscriptionsParams) =>
  useQuery({
    queryKey: [SubscriptionQueryKeysEnum.SUBSCRIPTION_PRODUCT_WITH_AUTH],
    queryFn: async () => {
      const bearerToken = getBearerToken();
      const response = await getSubscriptionsWithAuth({
        organizationId,
        headers: {
          Authorization: bearerToken,
        },
      });
      return response;
    },
    enabled,
    staleTime: ONE_HOUR_IN_MS,
    select: (data) => transformAndGroupSubscriptionData(data),
  });

/**
 * Custom hook that provides a mutation for changing the subscription plan.
 *
 * This hook utilizes the `useMutation` hook to create a mutation function
 * that can be used to change the subscription plan by calling the `changePlanTo` function.
 *
 * @returns {object} An object containing the mutation function and its state.
 */
export const useChangePlanTo = () => useMutation({ mutationFn: changePlanTo });

/**
 * Custom hook to expire a checkout session.
 *
 * This hook utilizes a mutation to expire a checkout session using the `expireCheckoutSession` function.
 *
 * @returns {object} The mutation object returned by `useMutation`.
 */
export const useExpireCheckoutSession = () =>
  useMutation({ mutationFn: expireCheckoutSession });

/**
 * Custom hook to handle the immediate upgrade of a subscription plan.
 *
 * This hook utilizes a mutation to perform the upgrade operation.
 *
 * @returns {object} The mutation object that can be used to trigger the upgrade plan immediately.
 */
export const useSwitchPlanImmediately = () =>
  useMutation({ mutationFn: switchPlanImmediately });

/**
 * Custom hook to calculate proration for a given price ID.
 *
 * This hook uses the `useQuery` hook from React Query to fetch proration data.
 * The query is enabled only if a `priceId` is provided.
 *
 * @param {string} [priceId] - The ID of the price for which proration is to be calculated.
 * @returns {object} The result of the `useQuery` hook, which includes the proration data and query status.
 */
export const useCalculateProration = ({
  priceId,
  orgId,
}: {
  priceId?: string;
  orgId: string;
}) =>
  useQuery({
    queryKey: [SubscriptionQueryKeysEnum.CALCULATE_PRORATION, priceId, orgId],
    queryFn: (ctx) =>
      calculateProration({
        priceId: ctx.queryKey[1] as string,
        orgId,
      }),
    enabled: !!priceId && !!orgId,
  });

/**
 * Custom hook that provides a mutation for the checkout to payment process.
 *
 * This hook utilizes the `useMutation` hook to create a mutation function
 * that handles the transition from checkout to payment.
 *
 * @returns {object} - The mutation object returned by `useMutation`.
 */
export const useCheckoutToPayment = () => {
  const pathname = usePathname();
  const organizationId = useOrganizationStore((state) => state.organizationId);

  const { firstPageView } = useHistoryContext();
  const country = Cookies.get(COOKIE_KEYS.COUNTRY_CODE) ?? 'US';
  const toolName = getCurrentFeature(pathname);

  return useMutation({
    mutationFn: (
      params: Omit<
        CheckoutToPaymentParams,
        'firstPageView' | 'country' | 'toolName' | 'organizationId'
      >
    ) =>
      checkoutToPayment({
        ...params,
        firstPageView,
        country,
        toolName,
        organizationId: organizationId ?? '',
      }),
  });
};

/**
 * Custom hook that provides a mutation for navigating to the Stripe billing page.
 *
 * This hook utilizes the `useMutation` hook to create a mutation function
 * that triggers the `goToStripeBilling` function. The mutation can be used
 * to initiate the process of redirecting the user to the Stripe billing page.
 *
 * @returns {object} The mutation object returned by `useMutation`, which includes
 *                   properties and methods to manage the mutation state and execution.
 */
export const useGoToStripeBilling = () =>
  useMutation({ mutationFn: goToStripeBilling });

export const useGetChurnkeyHash = ({
  enabled = true,
}: {
  enabled?: boolean;
} = {}) => {
  const user = useUserStoreContext((state) => state.user);
  return useQuery({
    queryKey: [SubscriptionQueryKeysEnum.CHURNKEY_HASH, user?.id],
    queryFn: getChurnkeyHash,
    enabled: !!user && enabled,
    staleTime: ONE_HOUR_IN_MS,
  });
};

export const useCancelUpgradeOrDowngrade = () => {
  return useMutation({
    mutationFn: cancelUpgradeOrDowngrade,
  });
};

export const useCancelSubscription = () => {
  return useMutation({
    mutationFn: cancelSubscription,
  });
};

/**
 * Custom hook to fetch available one-time credit top-up products.
 *
 * @param {object} options - Hook options.
 * @param {boolean} options.enabled - Whether the query should be enabled.
 * @returns The query result containing the first top-up product's prices, sorted by price descending.
 */
export const useGetTopUps = ({ enabled }: { enabled: boolean }) =>
  useQuery({
    queryKey: [SubscriptionQueryKeysEnum.TOP_UP_PRODUCTS],
    queryFn: getTopUps,
    staleTime: ONE_HOUR_IN_MS,
    enabled,
    select: (data) => {
      const product = data.result[0];
      if (!product) return [];
      return [...product.StripePrice].sort((a, b) => b.price - a.price);
    },
  });

/**
 * Custom hook that provides a mutation for initiating a credits top-up checkout.
 *
 * Constructs success and cancel URLs, injects the user's country, and
 * calls the checkoutToTopUp service to get a Stripe checkout redirect URL.
 */
export const useCheckoutToTopUp = () => {
  const country = Cookies.get(COOKIE_KEYS.COUNTRY_CODE) ?? 'US';
  const organizationId = useOrganizationStore((state) => state.organizationId);

  return useMutation({
    mutationFn: (priceId: string) => {
      const successUrl = window.location.origin;
      const cancelUrl = window.location.href;

      return checkoutToTopUp({
        priceId,
        successUrl,
        cancelUrl,
        country,
        organizationId: organizationId ?? '',
      });
    },
  });
};
