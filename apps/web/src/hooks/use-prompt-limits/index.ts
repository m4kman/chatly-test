import type { APIEndpointsEnum } from '@/constants/api-constants';
import { useCallback, useMemo } from 'react';

import { useIsClient } from 'usehooks-ts';
import { useShallow } from 'zustand/shallow';

import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';
import { useGetOrganizationCredits } from '../organization/use-get-organization-credits';
import { useGetSubscriptionPlans } from '../use-get-subscription-plans';
import { useGetFreeUserQuota } from '../user';

export const usePromptLimits = () => {
  const { user, subscription } = useUserStoreContext(
    useShallow((state) => ({
      user: state.user,
      subscription: state.subscription,
    }))
  );
  const { data: creditsData } = useGetOrganizationCredits();
  const { data: packages } = useGetSubscriptionPlans();
  const { data: quota } = useGetFreeUserQuota();

  const credits = creditsData?.total;

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const isClient = useIsClient();
  const userId = user?.id;

  const hasReachedLimit = useCallback(
    (path: APIEndpointsEnum) => {
      if (isSubscriptionActive) return !credits;

      if (!quota) return false;
      const feature = quota.features.find((feat) => feat.path === path);
      if (!feature) return false;
      return feature.consumed === feature.limit;
    },
    [credits, isSubscriptionActive, quota]
  );

  const hasEnoughCredits = useCallback(
    (cost: number) => (credits ? credits > cost : true),
    [credits]
  );

  const getSubscribedUserPackageCredits = useCallback(() => {
    if (!isSubscriptionActive) return credits ?? 0;

    let packageCredits = 0;

    Object.values(packages ?? {}).forEach((pkg) =>
      pkg.forEach((plan) => {
        if (
          plan.stripePriceId === subscription?.stripe?.StripePrice.stripePriceId
        ) {
          packageCredits = plan.tokens;
        }
      })
    );

    return packageCredits;
  }, [isSubscriptionActive, packages, subscription, credits]);

  const getCreditsLeft = useCallback(() => credits ?? 0, [credits]);

  const getUsedPrompts = useCallback(() => {
    if (!credits) return 0;

    const packageCredits = getSubscribedUserPackageCredits();

    return packageCredits ? packageCredits - (credits ?? 0) : 0;
  }, [credits, getSubscribedUserPackageCredits]);

  const getUsagePercentage = useCallback(() => {
    if (!isClient || !userId) return 0;

    const limit = getSubscribedUserPackageCredits();
    if (limit === null || limit === 0) {
      return 0;
    }

    const usedCredits = getUsedPrompts();

    return (usedCredits * 100) / limit;
  }, [isClient, userId, getUsedPrompts, getSubscribedUserPackageCredits]);

  const getGenerationsByPriceId = useCallback(
    (priceId: string, minimumCreditCount?: number) => {
      if (!minimumCreditCount) return 0;

      let totalTokens = 0;
      Object.values(packages ?? {}).forEach((pkg) =>
        pkg.forEach((plan) => {
          if (plan.stripePriceId === priceId) {
            totalTokens = plan.tokens;
          }
        })
      );
      return Math.floor(totalTokens / minimumCreditCount);
    },
    [packages]
  );

  return useMemo(
    () => ({
      getCreditsLeft,
      getUsedPrompts,
      getUsagePercentage,
      hasReachedLimit,
      hasEnoughCredits,
      getGenerationsByPriceId,
      getSubscribedUserPackageCredits,
    }),
    [
      getCreditsLeft,
      getUsedPrompts,
      getUsagePercentage,
      hasReachedLimit,
      hasEnoughCredits,
      getGenerationsByPriceId,
      getSubscribedUserPackageCredits,
    ]
  );
};
