import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import Cookies from 'js-cookie';

import { useShallow } from 'zustand/react/shallow';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { createModelNameForEvent } from '@/utils/analytic-events/model';
import { useUserAnalyticsInfo } from '../use-user-analytics-info';

export const useProModalSubscription = () => {
  const utmPlan = Cookies.get(COOKIE_KEYS.UTM_PLAN);
  const { subscriptionPlans, models } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      subscriptionPlans: state.subscriptionPlans,
      models: state.models,
    }))
  );

  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const { userPlan } = useUserAnalyticsInfo();
  if (isSubscriptionActive) {
    switch (userPlan) {
      case SubscriptionProductType.STARTER:
        return { planToDisplay: SubscriptionProductType.STANDARD };
      default:
        return { planToDisplay: SubscriptionProductType.PRO };
    }
  }

  const planToBeAdvertised = subscriptionPlans.find(
    (plan) => plan.utmPlan === utmPlan && plan.isActive
  );
  const planToDisplay = planToBeAdvertised
    ? SubscriptionProductType[planToBeAdvertised.planKey]
    : SubscriptionProductType.STANDARD;

  const modelsInTrigger = models.map((model) =>
    createModelNameForEvent(model.name)
  );
  const isPopTrigger = modelsInTrigger.includes(
    typeof window !== 'undefined'
      ? (sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER) ??
          '')
      : ''
  );
  return {
    planToDisplay: isPopTrigger
      ? SubscriptionProductType.STANDARD
      : planToDisplay,
  };
};
