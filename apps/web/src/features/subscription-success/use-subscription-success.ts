import { PageName } from '@repo/constants/analytic-events/page-name';
import {
  PaymentCurrency,
  PaymentMethod,
} from '@repo/constants/analytic-events/payment';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { UserPlanPeriod } from '@repo/constants/analytic-events/user-plan-period';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

import { useEffect, useMemo, useState } from 'react';
import { toast } from '@/components/toast';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useGetOrganizationCredits } from '@/hooks/organization/use-get-organization-credits';
import { useExpireCheckoutSession } from '@/hooks/payment/subscription';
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

export const useSubscriptionSuccess = (checkoutSessionId: string) => {
  const [isLoading, setIsLoading] = useState(true);
  const organizationId = useOrganizationStore((state) => state.organizationId);
  const { aggregator } = useAnalyticsContext();
  const setSubscription = useUserStoreContext((state) => state.setSubscription);
  const router = useRouter();
  const { mutateAsync: expireCheckoutSessionAsync } =
    useExpireCheckoutSession();

  const { email, userId, slug, userPlan, source } = useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();
  const { data: credits, isLoading: isCreditsLoading } =
    useGetOrganizationCredits();

  const imageTokensLeft = useMemo(() => credits?.total, [credits]);

  useEffect(() => {
    // if the code has reached this point that means the checkout session expiration was valid
    const fetchUserSubscriptionAndLogEvent = async () => {
      try {
        const authHeader = getAuthHeader(Cookies.get(COOKIE_KEYS.TOKEN)!);
        const {
          result: { price, paidPrice },
        } = await expireCheckoutSessionAsync({
          checkoutSessionId,
          ...authHeader,
        });
        const { subscription } = await getUserSubscription({
          orgId: organizationId ?? '',
          headers: authHeader,
        });
        setIsLoading(false);
        setSubscription(subscription);

        const { isSubscriptionActive } = getUserSubscriptionInfo(subscription);

        if (!isSubscriptionActive) {
          return;
        }
        const planPrice = subscription.stripe?.StripePrice.price ?? 0;

        const userPlanPeriod = getUserPlanPeriod({
          billingInterval: subscription.stripe?.StripePrice.billingInterval,
        });

        aggregator.log(
          ANALYTIC_EVENTS.purchased.withProperties({
            amount_charged: paidPrice,
            amount: price,
            currency:
              subscription.stripe?.StripePrice.currency ?? PaymentCurrency.USD,
            subscription_downgrade: false,
            distinct_id: userId,
            subscription_upgrade: false,
            payment_method: PaymentMethod.STRIPE,
            old_plan_period: UserPlanPeriod.FREE,
            trigger:
              sessionStorage.getItem(
                SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER
              ) ?? '',
            page_name: PageName.SUBSCRIPTION_SUCCESS,
            source,
            slug,
            email,
            user_id: userId,
            user_account_status: getUserAccountStatus(isSubscriptionActive),
            user_plan_period: userPlanPeriod,
            user_plan: userPlan,
            tokens_amount: imageTokensLeft ?? 0,
            device: deviceType,
            ...extractUtmParamsFromCookies(),
          })
        );

        // Fire bing event
        if (window.uetq) {
          window.uetq.push('event', 'purchase', {
            revenue_value: planPrice,
            currency: PaymentCurrency.USD,
          });
        }
        // Remove UTM campaign cookie
        Cookies.remove(COOKIE_KEYS.UTM_CAMPAIGN);
      } catch {
        toast.error('There was an error while getting your subscription');
        router.push(ABSOLUTE_ROUTES.ROOT);
      }
    };

    if (isCreditsLoading) return;

    fetchUserSubscriptionAndLogEvent();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [credits]);

  useEffect(() => {
    sessionStorage.removeItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
    );
  }, []);

  return { isLoading };
};
