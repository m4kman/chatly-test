import type { PaymentServerResponse } from '@repo/libs/api-clients/payment-client';
import type { DiscountPercentages } from '@repo/types/remote-config';
import type {
  GetUserSubscriptionInfoResult,
  RedirectionResponse,
  RevenueCatProduct,
  StripePrice,
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
  SubscriptionProduct,
} from '@repo/types/subscription';
import type { UserStateSubscription } from '@/stores/user-store';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import {
  BillingInterval,
  SUBSCRIPTION_CTA_LOCAL_STORAGE_KEYS,
} from '@repo/constants/subscription';
import {
  CurrentStatus,
  InvoiceStatus,
  RevenueCatBillingInterval,
  SubscriptionProductType,
} from '@repo/types/subscription';
import dayjs from 'dayjs';

import { groupBy, sortBy } from 'underscore';
import { toast } from '@/components/toast';

export const MONTHS_IN_YEAR = 12;
export const MONTHS_IN_QUARTER = 3;
export const BILLING_INTERVAL_ORDER = [
  BillingInterval.MONTHLY,
  BillingInterval.QUARTERLY,
  BillingInterval.YEARLY,
];

export const DESCRIPTIONS = {
  [BillingInterval.MONTHLY]:
    'Get a taste of pro membership and enjoy unlimited chats for one month.',
  [BillingInterval.QUARTERLY]:
    'Enjoy access to pro member features and unlimited chats for 3 months',
  [BillingInterval.YEARLY]:
    'Access to all pro member-only features with unlimited chats for the entire year',
};

type GetChangeSubscriptionLabelAndRoute = (
  currentPriceItem: StripePrice,
  subscribedPriceItem: StripePrice | RevenueCatProduct,
  isPendingChange: boolean | undefined
) => {
  label: SubscriptionPlanItemLabel;
  isSubscribed: boolean;
  to: string;
};

/**
 * Determines the label and route for changing a subscription plan based on the current and subscribed price items,
 * and whether there is a pending change.
 *
 * @param currentPriceItem - The current subscription price item.
 * @param subscribedPriceItem - The subscribed subscription price item.
 * @param isPendingChange - A boolean indicating if there is a pending change in the subscription.
 * @returns An object containing:
 *  - `label`: The label indicating the type of subscription change (e.g., 'Upgrade', 'Downgrade', 'Pending Upgrade', 'Pending Downgrade').
 *  - `isSubscribed`: A boolean indicating the subscription status (always `false` in this implementation).
 *  - `to`: The route to navigate to for changing the subscription.
 */
const getChangeSubscriptionLabelAndRoute: GetChangeSubscriptionLabelAndRoute = (
  currentPriceItem,
  subscribedPriceItem,
  isPendingChange
) => {
  let label: SubscriptionPlanItemLabel;
  let to;

  if (currentPriceItem.price < subscribedPriceItem.price) {
    if (isPendingChange) {
      label = 'Pending Downgrade';
    } else {
      label = 'Downgrade';
    }
  } else if (isPendingChange) {
    label = 'Pending Upgrade';
  } else {
    label = 'Upgrade';
  }

  if (isPendingChange) {
    to = ABSOLUTE_ROUTES.SUBSCRIPTION;
  } else {
    to = `${ABSOLUTE_ROUTES.SWITCH_PLAN}?priceId=${encodeURIComponent(
      currentPriceItem.stripePriceId
    )}`;
  }

  return {
    label,
    isSubscribed: false,
    to,
  };
};

type GetCurrentPlanComparison = (
  currentPriceItem: StripePrice,
  subscribedPriceItem?: StripePrice | RevenueCatProduct | null,
  isPendingChange?: boolean
) => {
  label: SubscriptionPlanItemLabel;
  isSubscribed: boolean;
  to: string;
};

/**
 * Compares the current plan with the subscribed plan and returns the appropriate
 * label, subscription status, and route.
 *
 * @param currentPriceItem - The current price item object.
 * @param subscribedPriceItem - The subscribed price item object.
 * @param isPendingChange - A boolean indicating if there is a pending change.
 * @returns An object containing the label, subscription status, and route.
 *
 * @example
 * const comparison = getCurrentPlanComparison(currentPriceItem, subscribedPriceItem, false);
 * console.log(comparison.label); // 'Subscribed' or 'Default' or 'Subscribe'
 */
export const getCurrentPlanComparison: GetCurrentPlanComparison = (
  currentPriceItem,
  subscribedPriceItem,
  isPendingChange
) => {
  const hasExistingSubscription = !!subscribedPriceItem;
  const isDefaultPlan = currentPriceItem.price === 0;

  const defaultRoute = ABSOLUTE_ROUTES.ROOT;
  const defaultLabel = isDefaultPlan ? 'Default' : 'Subscribe';

  if (isDefaultPlan) {
    return {
      label: defaultLabel,
      isSubscribed: false,
      to: defaultRoute,
    };
  }

  // the user is not subscribed to any plan
  if (!hasExistingSubscription) {
    return {
      to: defaultRoute,
      label: defaultLabel,
      isSubscribed: false,
    };
  }

  // the user is subscribed to the current plan
  if (currentPriceItem.id === subscribedPriceItem.id) {
    return {
      label: 'Subscribed',
      isSubscribed: true,
      to: defaultRoute,
    };
  }

  // the user is subscribed to a different plan
  if (hasExistingSubscription) {
    return {
      ...getChangeSubscriptionLabelAndRoute(
        currentPriceItem,
        subscribedPriceItem,
        isPendingChange
      ),
    };
  }

  // fallback
  return {
    label: defaultLabel,
    isSubscribed: false,
    to: ABSOLUTE_ROUTES.ROOT,
  };
};

export const getSubscriptionStatus = ({
  isActive,
  isFailed,
  isPastDue,
  isCancelled,
}: {
  isPastDue: boolean;
  isActive: boolean;
  isFailed: boolean;
  isCancelled: boolean;
}) => {
  if (isCancelled) return 'Pending Cancellation';
  if (isFailed) return 'Failed';
  if (isPastDue) return 'Pending';
  if (isActive) return 'Active';

  return 'Inactive';
};

/**
 * Retrieves detailed information about a user's subscription.
 *
 * @param {UserStateSubscription | null} subscription - The user's subscription object, which may be null.
 * @returns {object} An object containing various details about the user's subscription:
 * - `stripeExpiresIn` {string}: The formatted expiration date of the Stripe subscription.
 * - `stripeFormattedBillingCycleEndDate` {string}: The formatted end date of the current billing cycle.
 * - `isStripeFailed` {boolean}: Indicates if the Stripe subscription has failed.
 * - `isStripeCanceled` {boolean}: Indicates if the Stripe subscription is pending cancellation.
 * - `isSubscriptionActive` {boolean}: Indicates if the subscription is currently active.
 * - `subscribedPriceItem` {StripePrice | undefined}: The Stripe price item associated with the subscription.
 * - `stripeSubscription` {StripeSubscription | undefined}: The Stripe subscription object.
 * - `hasStripeSubscription` {boolean}: Indicates if there is an existing Stripe subscription.
 * - `activeStripePlanName` {string}: The name of the active Stripe plan, including billing interval and valid platform.
 */
export const getUserSubscriptionInfo = (
  subscription: UserStateSubscription | null
): GetUserSubscriptionInfoResult => {
  const hasExistingStripeSubscription = !!subscription?.stripe;
  const hasExistingRevenueCatSubscription = !!subscription?.revenueCat;
  const hasActiveSubscription = subscription?.isActive ?? false;

  let stripeBillingCycleEndDate: string | undefined;
  if (hasExistingStripeSubscription) {
    stripeBillingCycleEndDate = subscription?.stripe?.endDate;
  } else if (hasExistingRevenueCatSubscription) {
    stripeBillingCycleEndDate = subscription?.revenueCat?.endDate;
  } else {
    stripeBillingCycleEndDate = undefined;
  }

  const stripeFormattedBillingCycleEndDate = dayjs(
    stripeBillingCycleEndDate
  ).format('MMM D, YYYY');

  const stripeExpiresIn = dayjs(stripeBillingCycleEndDate).format(
    'MMM D, YYYY'
  );

  // Stripe Subscription
  if (hasExistingStripeSubscription && subscription?.stripe) {
    return {
      hasStripeSubscription: true,
      stripeSubscription: subscription.stripe,
      subscribedPriceItem: subscription.stripe.StripePrice,
      activePlanName:
        subscription.stripe.StripePrice.StripeProduct?.name ??
        SubscriptionProductType.FREE,
      activeStripeBillingInterval:
        subscription.stripe.StripePrice.billingInterval,
      stripeExpiresIn,
      stripeFormattedBillingCycleEndDate,
      isStripeFailed:
        subscription.stripe.invoiceStatus === InvoiceStatus.INCOMPLETE,
      isStripePastDue:
        subscription.stripe.invoiceStatus === InvoiceStatus.PAST_DUE,
      isStripeCanceled:
        subscription.stripe.currentStatus ===
        CurrentStatus.PENDING_CANCELLATION,
      isSubscriptionActive: hasActiveSubscription,
      billingInterval: subscription.stripe.StripePrice.billingInterval,
      revenueCatSubscriptionPlatfrom: undefined,
      hasExistingRevenueCatSubscription: false,
    };
  }

  // RevenueCat Subscription
  if (hasExistingRevenueCatSubscription && subscription?.revenueCat) {
    return {
      hasStripeSubscription: false,
      stripeSubscription: undefined,
      subscribedPriceItem: subscription.revenueCat.RevenuecatProduct!,
      activePlanName:
        subscription.revenueCat.RevenuecatProduct?.name ??
        RevenueCatBillingInterval.WEEKLY,
      activeStripeBillingInterval: undefined,
      stripeExpiresIn,
      stripeFormattedBillingCycleEndDate,
      isStripeFailed: false,
      isStripePastDue: false,
      isStripeCanceled: false,
      isSubscriptionActive: hasActiveSubscription,
      billingInterval: subscription.revenueCat.RevenuecatProduct?.name,
      revenueCatSubscriptionPlatfrom:
        subscription.revenueCat.RevenuecatProduct?.store,
      hasExistingRevenueCatSubscription: true,
    };
  }

  // No Subscription
  return {
    hasStripeSubscription: false,
    stripeSubscription: undefined,
    subscribedPriceItem: undefined,
    activePlanName: SubscriptionProductType.FREE,
    activeStripeBillingInterval: undefined,
    stripeExpiresIn,
    stripeFormattedBillingCycleEndDate,
    isStripeFailed: false,
    isStripePastDue: false,
    isStripeCanceled: false,
    isSubscriptionActive: false,
    billingInterval: undefined,
    revenueCatSubscriptionPlatfrom: undefined,
    hasExistingRevenueCatSubscription: false,
  };
};

/**
 * Calculates the cut-off price based on the billing interval, original price, and discount.
 *
 * @param {object} params - The parameters for the function.
 * @param {BillingInterval} params.billingInterval - The billing interval (e.g., monthly, yearly).
 * @param {number} params.price - The original price before discount.
 * @param {number} params.discount - The discount percentage to be applied.
 * @returns {number} - The calculated cut-off price. If the billing interval is not monthly,
 *                     it returns the monthly price adjusted for the discount. Otherwise,
 *                     it returns the original price.
 */
export const getCutOffPrice = ({
  billingInterval,
  price,
  discount,
}: {
  billingInterval: BillingInterval;
  price: number;
  discount: number;
}) => {
  if (billingInterval !== BillingInterval.MONTHLY) {
    return Math.floor(price / (1 - discount / 100));
  }

  return price;
};

/**
 * Handles the redirection upon a successful payment response.
 *
 * @param {object} param - The parameter object.
 * @param {RedirectionResponse} param.result - The result object containing the redirection URL.
 * @param {string} param.result.url - The URL to which the user will be redirected.
 */
export const handleRedirectSuccess = ({
  result: { url },
}: PaymentServerResponse<RedirectionResponse>) => {
  window.open(url, '_self');
};

/**
 * Handles errors that occur during a redirect operation by displaying an error message using the `toast` library.
 *
 * @param error - The error object that was thrown. It can be of any type.
 *
 * If the error is an instance of `Error`, it displays the error message.
 * If the error is an object with a `message` property of type `string`, it displays the message.
 * Otherwise, it displays a generic error message indicating that something went wrong during the redirect.
 */
export const handleRedirectError = (error: unknown) => {
  if (error instanceof Error) {
    toast.error(error.message);
  } else if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error
  ) {
    if (typeof error.message === 'string') {
      toast.error(error.message);
    }
  } else {
    toast.error('Something went wrong while redirecting');
  }
};

/**
 * Transforms and sorts subscription product data from the payment server response.
 *
 * @param response - The response from the payment server containing an array of subscription products.
 * @returns An array of subscription plan items, sorted by billing interval.
 *
 * The function performs the following steps:
 * 1. Group the data by billing interval
 * 2. Sort the data by product typebilling interval
 *
 * Each subscription plan item includes:
 * - `id`: The unique identifier of the price.
 * - `isPopular`: A boolean indicating if the billing interval is yearly.
 * - `billingInterval`: The billing interval of the price.
 * - `name`: The name of the plan based on the billing interval.
 * - `stripePriceId`: The Stripe price identifier.
 * - `price`: The price amount.
 * - `priceType`: The type of the price.
 * - `currency`: The currency of the price.
 * - `description`: A description based on the billing interval.
 * - `maxQuantity`: The maximum quantity allowed.
 * - `minQuantity`: The minimum quantity allowed.
 * - `priceDetails`: Additional details about the price.
 */
export type TransformedSubscriptionPlans = Record<
  BillingInterval,
  SubscriptionPlanItemType[]
>;
export const transformAndGroupSubscriptionData = (
  response: PaymentServerResponse<SubscriptionProduct[]>
): TransformedSubscriptionPlans => {
  const flattenedData = response?.result?.flatMap<SubscriptionPlanItemType>(
    (item) =>
      item.StripePrice.map((price) => ({
        id: price.id,
        isPopular: item.name === SubscriptionProductType.STANDARD,
        billingInterval: price.billingInterval,
        name: item.name,
        stripePriceId: price.stripePriceId,
        price: price.price,
        priceType: price.priceType,
        currency: price.currency,
        description: DESCRIPTIONS[price.billingInterval],
        maxQuantity: price.maxQuantity,
        minQuantity: price.minQuantity,
        priceDetails: price.priceDetails,
        type: item.name,
        tokens: price.tokens,
        seats: price.seats,
        businessType: item.businessType,
      }))
  );

  const productTypeOrder = Object.values(SubscriptionProductType);
  const billingIntervalOrder = Object.values(BillingInterval);

  const sortedData = sortBy(flattenedData, (item) => [
    billingIntervalOrder.indexOf(item.billingInterval),
    productTypeOrder.indexOf(item.name),
  ]);

  const groupedData = groupBy(
    sortedData,
    'billingInterval'
  ) as TransformedSubscriptionPlans;
  return groupedData;
};

export const getDiscountedPrice = ({
  price,
  discount,
  shouldApplyDiscount = false,
}: {
  price: number;
  discount: number;
  shouldApplyDiscount?: boolean;
}) => {
  return shouldApplyDiscount ? price - (price * discount) / 100 : price;
};

/**
 * Calculates the monthly price based on the given price and billing interval.
 *
 * @param {object} params - The parameters for calculating the monthly price.
 * @param {number} params.price - The total price for the given billing interval.
 * @param {BillingInterval} params.billingInterval - The interval at which billing occurs. It can be quarterly, yearly, or monthly.
 * @param {DiscountPercentages} params.discountPercentages - The discount percentages for each billing interval.
 * @param {boolean} [params.shouldApplyDiscount] - Whether to apply the discount.
 * @param {number} [params.decimalPrecision] - The number of decimal places to show.
 * @returns {number} The monthly price formatted to the specified decimal places.
 */
export const getMonthlyPrice = ({
  price,
  billingInterval,
  discountPercentages,
  shouldApplyDiscount = false,
  decimalPrecision = 1,
}: {
  price: number;
  billingInterval: BillingInterval;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  decimalPrecision?: number;
}) => {
  const discount = discountPercentages[billingInterval];
  const discountedPrice = getDiscountedPrice({
    price,
    discount,
    shouldApplyDiscount,
  });

  if (billingInterval === BillingInterval.QUARTERLY) {
    return Number(
      (discountedPrice / MONTHS_IN_QUARTER).toFixed(decimalPrecision)
    );
  }
  if (billingInterval === BillingInterval.YEARLY) {
    return Number((discountedPrice / MONTHS_IN_YEAR).toFixed(decimalPrecision));
  }

  return Number(discountedPrice.toFixed(decimalPrecision));
};

/**
 * Calculates the daily price based on the given price and billing interval.
 *
 * @param {object} params - The parameters for calculating the daily price.
 * @param {number} params.price - The total price for the given billing interval.
 * @param {BillingInterval} params.billingInterval - The interval at which billing occurs. It can be quarterly, yearly, or monthly.
 * @param {DiscountPercentages} params.discountPercentages - The discount percentages for each billing interval.
 * @param {boolean} [params.shouldApplyDiscount] - Whether to apply the discount.
 * @param {number} [params.decimalPrecision] - The number of decimal places to show.
 * @returns {number} The daily price formatted to the specified decimal places.
 */
export const getDailyPrice = ({
  price,
  billingInterval,
  discountPercentages,
  shouldApplyDiscount = false,
  decimalPrecision = 2,
}: {
  price: number;
  billingInterval: BillingInterval;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  decimalPrecision?: number;
}) => {
  const daysInMonth = 30;
  const daysInQuarter = MONTHS_IN_QUARTER * daysInMonth;
  const daysInYear = MONTHS_IN_YEAR * daysInMonth;
  const discount = discountPercentages[billingInterval];
  const discountedPrice = shouldApplyDiscount
    ? price - (price * discount) / 100
    : price;
  if (billingInterval === BillingInterval.QUARTERLY) {
    return Number((discountedPrice / daysInQuarter).toFixed(decimalPrecision));
  }
  if (billingInterval === BillingInterval.YEARLY) {
    return Number((discountedPrice / daysInYear).toFixed(decimalPrecision));
  }
  return Number((discountedPrice / daysInMonth).toFixed(decimalPrecision));
};

/**
 * Removes the substring 'ly' from the given billing interval string.
 *
 * @param billingInterval - The billing interval string from which 'ly' should be removed.
 *                          If undefined, an empty string is returned.
 * @returns The billing interval string without 'ly', or an empty string if the input is undefined.
 */
export const removeSuffixFromBillingInterval = (
  billingInterval: BillingInterval | RevenueCatBillingInterval | undefined
) => (billingInterval ? billingInterval.replace('ly', '') : '');

export const getNextPossiblePlan = (
  currentPlan: SubscriptionProductType | string
): SubscriptionProductType => {
  const planSequence = Object.values(SubscriptionProductType);

  if (currentPlan !== SubscriptionProductType.FREE) {
    return SubscriptionProductType.FREE;
  }

  const currentIndex = planSequence.indexOf(currentPlan);

  return currentIndex >= 0 && currentIndex < planSequence.length - 2
    ? planSequence[currentIndex + 1]
    : currentPlan;
};

/**
 * Tells us if the first interval is longer than the second interval
 * @param firstInterval - The first billing interval to compare
 * @param secondInterval - The second billing interval to compare
 * @returns Whether the first interval is longer than the second
 */
export const isLongerInterval = (
  firstInterval: BillingInterval,
  secondInterval: BillingInterval
): boolean =>
  BILLING_INTERVAL_ORDER.indexOf(firstInterval) >
  BILLING_INTERVAL_ORDER.indexOf(secondInterval);

export const getSubscriptionCTAModalLocalStorageKey = (user_id: string) => {
  return `${SUBSCRIPTION_CTA_LOCAL_STORAGE_KEYS.SEEN}-${user_id}`;
};
