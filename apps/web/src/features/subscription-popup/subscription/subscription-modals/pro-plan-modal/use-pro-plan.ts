import { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_ACTION } from '@repo/constants/analytic-events/subscription-popup-action';
import { SUBSCRIPTION_POPUPS } from '@repo/constants/analytic-events/subscription-popup-types';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { DialogName } from '@repo/constants/dialogs';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { BillingInterval } from '@repo/constants/subscription';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import Cookies from 'js-cookie';
import { useQueryState } from 'nuqs';
import { useEffect, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useSubscriptionOfferings } from '@/hooks/subscription/use-subscription-offerings';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCoupon } from '@/hooks/use-coupon';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useProModalSubscription } from '@/hooks/use-pro-modal-subscription';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

export const useProPlan = () => {
  const { planToDisplay } = useProModalSubscription();

  const [, setUtmPlan] = useQueryState(SEARCH_PARAM_KEYS.UTM_PLAN);

  const { isPending: isPendingSubscriptionPlans } = useGetSubscriptionPlans();
  const { isSubscriptionLoading } = useUserSubscriptionInfo();

  const { isOpen, setIsOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.PRO_MODAL),
      setIsOpen: state.setDialogOpen,
    }))
  );
  const [selectedInterval, setSelectedInterval] = useState(
    BillingInterval.QUARTERLY
  );
  const { deviceType } = useHistoryContext();

  const { transformedProModalFeatures: transformedFeatures } =
    useSubscriptionOfferings({
      planName: planToDisplay,
      billingInterval: selectedInterval,
    });

  const { aggregator } = useAnalyticsContext();

  const {
    discountPercentages,
    shouldUseCoupon,
    discountBadgeValues,
    couponDetails,
  } = useCoupon();

  const {
    email,
    userId,
    userPlanPeriod,
    userAccountStatus,
    page,
    slug,
    userPlan,
    source,
  } = useUserAnalyticsInfo();

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  useEffect(() => {
    if (isOpen) {
      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_open.withProperties({
          email,
          user_id: userId,
          user_plan_period: userPlanPeriod,
          user_account_status: userAccountStatus,
          page_name: page,
          source,
          slug,
          type: SUBSCRIPTION_POPUPS.PRO_PLAN,
          user_plan: userPlan,
          device: deviceType,
        })
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        AddToCartTrigger.PRO_PLAN
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.POPUP_NAME,
        SUBSCRIPTION_POPUPS.PRO_PLAN
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_action.withProperties({
          email,
          user_id: userId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          page_name: page,
          source,
          slug,
          type: SUBSCRIPTION_POPUPS.PRO_PLAN,
          trigger:
            sessionStorage.getItem(
              ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
            ) ?? '',
          action: SUBSCRIPTION_POPUP_ACTION.CLOSE,
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    }
    setIsOpen(DialogName.PRO_MODAL, false);
  };

  useEffect(() => {
    if (isSubscriptionActive) {
      setUtmPlan(null);
      Cookies.remove(COOKIE_KEYS.UTM_PLAN);
    }
  }, [isSubscriptionActive, setUtmPlan]);

  return {
    isOpen,
    handleOpenChange,
    selectedInterval,
    setSelectedInterval,
    transformedFeatures,
    setIsModalOpen: (open: boolean) => setIsOpen(DialogName.PRO_MODAL, open),
    planType: planToDisplay,
    discountPercentages,
    shouldApplyDiscount: shouldUseCoupon,
    discountBadgeValues,
    couponDetails,
    isPendingSubscriptionPlans,
    isSubscriptionLoading,
  };
};
