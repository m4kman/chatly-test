import type { PageName } from '@repo/constants/analytic-events/page-name';
import type { UserAccountStatus } from '@repo/constants/analytic-events/user-account-status';
import type { UserPlanPeriod } from '@repo/constants/analytic-events/user-plan-period';
import { useMemo } from 'react';

import { useHistoryContext } from '@/contexts/history-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';
import {
  getUserAccountStatus,
  getUserPlan,
  getUserPlanPeriod,
} from '@/utils/analytic-events/user-analytics';

interface UseUserAnalyticsInfoReturn {
  page: PageName | '';
  source: string;
  slug: string;
  userId: string;
  name: string;
  email: string;
  userAccountStatus: UserAccountStatus;
  userPlanPeriod: UserPlanPeriod;
  userPlan: string;
  firstPageView: string | PageName;
  signUpCTA: string;
}

export const useUserAnalyticsInfo = (): UseUserAnalyticsInfoReturn => {
  const { page, source, firstPageView, signUpCTA, slug } = useHistoryContext();

  const user = useUserStoreContext((state) => state.user);
  const { stripeSubscription, isSubscriptionActive } =
    useUserSubscriptionInfo();

  const userAccountStatus: UserAccountStatus = useMemo(
    () => getUserAccountStatus(isSubscriptionActive),
    [isSubscriptionActive]
  );

  const userPlanPeriod = useMemo(
    () =>
      getUserPlanPeriod({
        billingInterval: stripeSubscription?.StripePrice.billingInterval,
      }),
    [stripeSubscription?.StripePrice.billingInterval]
  );

  const userPlan = useMemo(
    () => getUserPlan(stripeSubscription?.StripePrice.StripeProduct?.name),
    [stripeSubscription?.StripePrice.StripeProduct?.name]
  );

  return useMemo(
    () => ({
      page,
      source,
      slug,
      userId: user?.id ?? '',
      name: user?.name ?? '',
      email: user?.email ?? '',
      userAccountStatus,
      userPlanPeriod,
      userPlan,
      firstPageView,
      signUpCTA,
    }),
    [
      page,
      source,
      slug,
      user?.id,
      user?.name,
      user?.email,
      userAccountStatus,
      userPlanPeriod,
      userPlan,
      firstPageView,
      signUpCTA,
    ]
  );
};
