import { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_ACTION } from '@repo/constants/analytic-events/subscription-popup-action';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { SUBSCRIPTION_POPUPS } from '@repo/constants/analytic-events/subscription-popup-types';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { BillingInterval } from '@repo/constants/subscription';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { getCurrentFeature } from '@repo/utils/url';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useSubscriptionOfferings } from '@/hooks/subscription/use-subscription-offerings';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCoupon } from '@/hooks/use-coupon';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useProModalSubscription } from '@/hooks/use-pro-modal-subscription';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

export const useDailyLimitModal = () => {
  const { planToDisplay } = useProModalSubscription();
  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const { isPending: isPendingSubscriptionPlans } = useGetSubscriptionPlans();
  const { isSubscriptionLoading } = useUserSubscriptionInfo();

  const { isDailyLimitModalOpen, openDialog, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isDailyLimitModalOpen: state.isDialogOpen(DialogName.DAILY_LIMIT),
      openDialog: state.openDialog,
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const setIsDailyLimitModalOpen = useCallback(
    (open: boolean) => setDialogOpen(DialogName.DAILY_LIMIT, open),
    [setDialogOpen]
  );
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentFeature = getCurrentFeature(pathname);
  const featureLimitMap: Record<
    FeatureList,
    { heading: string; description: string }
  > = {
    [FeatureList.AI_CHAT]: {
      heading: 'chats',
      description: "You've reached your daily chat limit.",
    },
    [FeatureList.IMAGE_GENERATION]: {
      heading: 'images',
      description: "You've reached your daily image limit.",
    },
    [FeatureList.AI_DOCS]: {
      heading: 'documents',
      description: "You've reached your daily doc limit.",
    },
  };
  const limitReachedContent = featureLimitMap[currentFeature] ?? {
    heading: '',
    description: '',
  };

  const [selectedInterval, setSelectedInterval] = useState(
    BillingInterval.QUARTERLY
  );
  const { transformedProModalFeatures: transformedFeatures } =
    useSubscriptionOfferings({
      planName: planToDisplay,
      billingInterval: selectedInterval,
    });

  const { aggregator } = useAnalyticsContext();

  const {
    page,
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    slug,
    userPlan,
    source,
  } = useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();

  const {
    discountPercentages,
    shouldUseCoupon,
    discountBadgeValues,
    couponDetails,
  } = useCoupon();

  const onDialogOpenChange = (open: boolean) => {
    if (!open) {
      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_action.withProperties({
          action: SUBSCRIPTION_POPUP_ACTION.CLOSE,
          page_name: page,
          source,
          slug,
          trigger:
            sessionStorage.getItem(
              ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
            ) ?? '',
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          email,
          user_id: userId,
          type: SUBSCRIPTION_POPUPS.DAILY_LIMIT,
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        SUBSCRIPTION_POPUP_TRIGGERS.DISCOUNT_MODAL
      );

      if (!isSubscriptionActive) {
        // The timeout is used to trigger after daily limit modal closes
        setTimeout(() => {
          openDialog(DialogName.DISCOUNT_MODAL);
        }, 1000);
      }
    }
    setIsDailyLimitModalOpen(open);
  };

  useEffect(() => {
    if (isDailyLimitModalOpen) {
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.POPUP_NAME,
        SUBSCRIPTION_POPUPS.DAILY_LIMIT
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.DAILY_LIMIT
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        AddToCartTrigger.DAILY_LIMIT
      );

      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_open.withProperties({
          type: SUBSCRIPTION_POPUPS.DAILY_LIMIT,
          page_name: page,
          slug,
          source,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          email,
          user_id: userId,
          device: deviceType,
        })
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDailyLimitModalOpen]);

  // effect to close the limit modal after successful sub upgrade
  useEffect(() => {
    if (
      isDailyLimitModalOpen &&
      searchParams.get(SEARCH_PARAM_KEYS.SUBSCRIPTION_SUCCESS) === 'true'
    ) {
      const url = new URL(window.location.href);
      url.searchParams.delete(SEARCH_PARAM_KEYS.SUBSCRIPTION_SUCCESS);
      window.history.replaceState(null, '', url.toString());
      setIsDailyLimitModalOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setIsDailyLimitModalOpen, isDailyLimitModalOpen, pathname]);

  return {
    isOpen: isDailyLimitModalOpen,
    onDialogOpenChange,
    selectedInterval,
    setSelectedInterval,
    transformedFeatures,
    limitReachedContent,
    setIsDailyLimitModalOpen,
    planType: planToDisplay,
    discountPercentages,
    shouldApplyDiscount: shouldUseCoupon,
    discountBadgeValues,
    couponDetails,
    isPendingSubscriptionPlans,
    isSubscriptionLoading,
  };
};
