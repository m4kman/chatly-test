import type { SubscriptionItemOfferingsProps } from '@repo/types/subscription';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { formatCompactNumber } from '@repo/utils/numbers';
import { useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';

export const useSubscriptionOfferings = ({
  planName,
  billingInterval,
}: SubscriptionItemOfferingsProps) => {
  const {
    subscriptionStandardModalFeatures,
    subscriptionBasicModalFeatures,
    globalConfig,
  } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      subscriptionStandardModalFeatures:
        state.subscriptionStandardModalFeatures,
      subscriptionBasicModalFeatures: state.subscriptionBasicModalFeatures,
      globalConfig: state.globalConfig,
    }))
  );

  const { data: subscriptions } = useGetSubscriptionPlans();

  const limits = useMemo(
    () => (subscriptions ? subscriptions[billingInterval][0].tokens : 0),
    [subscriptions, billingInterval]
  );

  const featureToBeUsed =
    planName === SubscriptionProductType.STARTER
      ? subscriptionBasicModalFeatures
      : subscriptionStandardModalFeatures;

  const transformedProModalFeatures = featureToBeUsed.features.map((item) => {
    if (item.feature) {
      return {
        ...item,
        description: item.description.replace(
          '{imagesCount}',
          `${formatCompactNumber(Math.floor(Number(limits) / globalConfig.imageGen.credits.minimum))}`
        ),
      };
    }
    return item;
  });

  return {
    transformedProModalFeatures,
  };
};
