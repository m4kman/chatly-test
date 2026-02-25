import type { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import type { StripePrice, Subscription } from '@repo/types/subscription';
import {
  PaymentCurrency,
  PaymentMethod,
} from '@repo/constants/analytic-events/payment';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { CurrentStatus } from '@repo/types/subscription';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import Cookies from 'js-cookie';
import { useEffect, useMemo } from 'react';

import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { getUserSubscription } from '@/services/payment-services/user';
import { useOrganizationStore } from '@/stores/organization-store';
import { useUserStoreContext } from '@/stores/user-store';
import {
  getUserAccountStatus,
  getUserPlanPeriod,
} from '@/utils/analytic-events/user-analytics';
import { getAuthHeader } from '@/utils/auth/common';
import { getUserSubscriptionInfo } from '@/utils/subscription';

interface UseChangePlanSuccessParams {
  currentSubscription: Subscription;
  changeToPlan: StripePrice;
}

export const useChangePlanSuccess = ({
  currentSubscription,
}: UseChangePlanSuccessParams) => {
  const organizationId = useOrganizationStore((state) => state.organizationId);
  const setSubscription = useUserStoreContext((state) => state.setSubscription);

  const { aggregator } = useAnalyticsContext();

  const { page, email, userId, slug, userPlan, source } =
    useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();
  const { getCreditsLeft } = usePromptLimits();
  const imageTokensLeft = useMemo(() => {
    return getCreditsLeft();
  }, [getCreditsLeft]);

  useEffect(() => {
    const refetchUserSubAndEventLog = async () => {
      try {
        sessionStorage.removeItem(
          SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
        );
        const { subscription } = await getUserSubscription({
          orgId: organizationId ?? '',
          headers: getAuthHeader(Cookies.get(COOKIE_KEYS.TOKEN)!),
        });

        setSubscription(subscription);

        const subscriptionInfo = getUserSubscriptionInfo(subscription);
        const stripePrice = subscriptionInfo.stripeSubscription?.StripePrice;
        const oldUserPlanPeriod = getUserPlanPeriod({
          billingInterval:
            currentSubscription.stripe?.StripePrice.billingInterval,
        });

        aggregator.log(
          ANALYTIC_EVENTS.purchased.withProperties({
            amount: stripePrice?.price ?? 0,
            currency: stripePrice?.currency ?? PaymentCurrency.USD,
            trigger:
              (sessionStorage.getItem(
                SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER
              ) as AddToCartTrigger) ?? '',
            subscription_downgrade:
              subscription.stripe?.currentStatus ===
              CurrentStatus.PENDING_DOWNGRADE,
            subscription_upgrade:
              subscription.stripe?.currentStatus !==
              CurrentStatus.PENDING_DOWNGRADE,
            payment_method: PaymentMethod.STRIPE,
            old_plan_period: oldUserPlanPeriod,
            page_name: page,
            source,
            slug,
            email,
            user_id: userId,
            user_account_status: getUserAccountStatus(
              subscriptionInfo.isSubscriptionActive
            ),
            user_plan_period: getUserPlanPeriod({
              billingInterval:
                subscription?.stripe?.StripePrice.billingInterval,
            }),
            distinct_id: userId,
            user_plan: userPlan,
            tokens_amount: imageTokensLeft ?? 0,
            device: deviceType,
            ...extractUtmParamsFromCookies(),
          })
        );
      } catch {
        toast.error('Failed to fetch user subscription');
      }
    };

    const timeout = setTimeout(refetchUserSubAndEventLog, 1000);

    return () => {
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageTokensLeft]);
};
