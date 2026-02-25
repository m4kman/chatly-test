import type { BillingInterval } from '@repo/constants/subscription';
import { UserAccountStatus } from '@repo/constants/analytic-events/user-account-status';
import { UserPlanPeriod } from '@repo/constants/analytic-events/user-plan-period';
import { SubscriptionProductType } from '@repo/types/subscription';

import { BILLING_INTERVAL_TO_USER_PLAN_PERIOD_MAP } from '@/hooks/use-user-analytics-info/use-user-analytics-info.constants';

/**
 * Determines the user's plan period based on their billing interval.
 *
 * @param {object} params - The parameters for determining the user's plan period.
 * @param {BillingInterval | null | undefined} params.billingInterval - The billing interval for the subscription.
 * @returns {UserPlanPeriod} The user's plan period.
 */
export const getUserPlanPeriod = ({
  billingInterval,
}: {
  billingInterval: BillingInterval | null | undefined;
}): UserPlanPeriod =>
  billingInterval
    ? BILLING_INTERVAL_TO_USER_PLAN_PERIOD_MAP[billingInterval]
    : UserPlanPeriod.FREE;

/**
 * Determines the user's account status based on their subscription status.
 *
 * @param isSubscriptionActive - A boolean indicating whether the user's subscription is active.
 * @returns The user's account status, either `UserAccountStatus.PREMIUM` if the subscription is active, or `UserAccountStatus.FREE` if it is not.
 */
export const getUserAccountStatus = (
  isSubscriptionActive: boolean
): UserAccountStatus =>
  isSubscriptionActive ? UserAccountStatus.PREMIUM : UserAccountStatus.FREE;

export const getUserPlan = (
  subscriptionProductName?: SubscriptionProductType
) => {
  return subscriptionProductName ?? SubscriptionProductType.FREE;
};
