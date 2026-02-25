import type { UseActiveSubscriptionPlanReturn } from './use-active-subscription-plan.types';
import { PENDING_PLAN_CHANGE_STATUSES } from '@repo/constants/subscription';

import dayjs from 'dayjs';

import { useGetCreditsInfo } from '@/hooks/subscription/credits/use-get-credits-info';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useUserStoreContext } from '@/stores/user-store';

export const useActiveSubscriptionPlan =
  (): UseActiveSubscriptionPlanReturn => {
    const userSubscription = useUserStoreContext((state) => state.subscription);

    const { data: subscriptions } = useGetSubscriptionPlans();

    const { totalCredits, subscriptionCredits, topupCredits } =
      useGetCreditsInfo();

    const {
      isStripeCanceled,
      isSubscriptionActive,
      stripeFormattedBillingCycleEndDate,
      isStripeFailed,
      stripeExpiresIn,
      subscribedPriceItem,
      hasStripeSubscription,
      isStripePastDue,
      hasExistingRevenueCatSubscription,
      activePlanName,
      billingInterval,
      revenueCatSubscriptionPlatfrom,
      stripeSubscription,
    } = useUserSubscriptionInfo();

    const pendingPlan = Object.values(subscriptions ?? {})
      .flat()
      .find((sub) => sub.id === userSubscription?.stripe?.newPriceId);

    return {
      isPendingPlanChange: PENDING_PLAN_CHANGE_STATUSES.includes(
        userSubscription?.stripe?.currentStatus ?? ''
      ),
      isFailed: isStripeFailed,
      isPastDue: isStripePastDue,
      expiresIn: dayjs(stripeExpiresIn)
        .subtract(1, 'day')
        .format('MMM D, YYYY'),
      activePlanName,
      isActive: isSubscriptionActive,
      isCancelled: isStripeCanceled,
      currentlySubscribedPlan: subscribedPriceItem,
      planName: <span className="capitalize">{activePlanName}</span>,
      renewalDate: stripeFormattedBillingCycleEndDate,
      hasStripeSubscription,
      hasExistingRevenueCatSubscription,
      billingInterval,
      revenueCatSubscriptionPlatfrom,
      currentStatus: userSubscription?.stripe?.currentStatus,
      pendingPlanName: `${pendingPlan?.name} ${pendingPlan?.billingInterval}`,
      stripeSubscription,
      seats: userSubscription?.stripe?.StripePrice.seats,
      totalCredits,
      subscriptionCredits,
      topupCredits,
    };
  };
