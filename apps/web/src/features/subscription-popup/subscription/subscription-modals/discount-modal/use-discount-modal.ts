import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_ACTION } from '@repo/constants/analytic-events/subscription-popup-action';
import { SUBSCRIPTION_POPUPS } from '@repo/constants/analytic-events/subscription-popup-types';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCoupon } from '@/hooks/use-coupon';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useProModalSubscription } from '@/hooks/use-pro-modal-subscription';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUserStoreContext } from '@/stores/user-store';
import { getUserPlanPeriod } from '@/utils/analytic-events/user-analytics';

export const useDiscountModal = () => {
  const [hasInitiatedCheckout, setHasInitiatedCheckout] = useState(false);
  const { isOpen, setIsOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.DISCOUNT_MODAL),
      setIsOpen: state.setDialogOpen,
    }))
  );

  const { planToDisplay } = useProModalSubscription();
  const { deviceType } = useHistoryContext();
  const { isSubscriptionLoading } = useUserSubscriptionInfo();

  const discountCouponModalsConfig = useRemoteConfigStoreContext(
    (state) => state.discountCouponModalsConfig
  );

  const { shouldUseCoupon } = useCoupon();

  const { discountPercentage, coupon, couponCode } = useMemo(() => {
    if (planToDisplay === SubscriptionProductType.STARTER) {
      return discountCouponModalsConfig.discount20;
    }

    if (hasInitiatedCheckout) {
      return discountCouponModalsConfig.discount50;
    }

    return discountCouponModalsConfig.discount30;
  }, [planToDisplay, discountCouponModalsConfig, hasInitiatedCheckout]);

  const user = useUserStoreContext((state) => state.user);

  const userSubscriptionInfo = useUserSubscriptionInfo();

  const { aggregator } = useAnalyticsContext();

  const {
    page,
    source,
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    slug,
    userPlan,
  } = useUserAnalyticsInfo();

  const { data: subscriptions } = useGetSubscriptionPlans();

  const monthlyPrice =
    subscriptions?.monthly.find((item) => item.type === planToDisplay)?.price ??
    0;

  const isStripeRedirect = usePathname() === ABSOLUTE_ROUTES.STRIPE_REDIRECT;

  const perDayPrice = (monthlyPrice / 30).toFixed(2);

  const perMonthDiscountedPrice = monthlyPrice
    ? monthlyPrice - monthlyPrice * (discountPercentage / 100)
    : 0;

  const perDayDiscountedPrice = Number(
    (perMonthDiscountedPrice / 30).toFixed(2)
  );

  const handleButtonAnalyticsClick = (plan: SubscriptionPlanItemType) => {
    if (!plan) return;

    // pop up event
    aggregator.log(
      ANALYTIC_EVENTS.subscription_popup_action.withProperties({
        trigger:
          sessionStorage.getItem(
            ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
          ) ?? '',
        action: SUBSCRIPTION_POPUP_ACTION.SUBSCRIBE,
        page_name: page,
        source,
        slug,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        email,
        user_id: userId,
        user_plan: userPlan,
        type: SUBSCRIPTION_POPUPS[`DISCOUNT_${discountPercentage}`],
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );

    const planPeriodClicked = getUserPlanPeriod({
      billingInterval: plan.billingInterval,
    });

    const trigger =
      `DISCOUNT_${discountPercentage}` as keyof typeof AddToCartTrigger;

    const atcCtaSource =
      (sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE
      ) as AtcCtaSource) ?? AtcCtaSource.SESSION_START;

    const modelName =
      atcCtaSource === AtcCtaSource.PRO_MODELS
        ? (sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.MODEL_NAME) ??
          '')
        : '';

    // add to cart event
    aggregator.log(
      ANALYTIC_EVENTS.add_to_cart.withProperties({
        amount: plan.price,
        currency: plan.currency,
        plan_period_clicked: planPeriodClicked,
        trigger: AddToCartTrigger[trigger],
        atc_cta_source: atcCtaSource,
        model_name: modelName,
        page_name: page,
        slug,
        source,
        email,
        user_id: userId,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        distinct_id: userId,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );
  };

  const onDialogOpenChange = (open: boolean) => {
    if (!open) {
      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_action.withProperties({
          action: SUBSCRIPTION_POPUP_ACTION.CLOSE,
          trigger:
            sessionStorage.getItem(
              ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
            ) ?? '',
          page_name: page,
          source,
          slug,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          email,
          user_id: userId,
          type: SUBSCRIPTION_POPUPS[`DISCOUNT_${discountPercentage}`],
          user_plan: userPlan,
          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
      setTimeout(() => {
        setHasInitiatedCheckout(false);
        sessionStorage.removeItem(
          SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
        );
      }, 500);
    }
    setIsOpen(DialogName.DISCOUNT_MODAL, open);
  };

  useEffect(() => {
    if (!user) return;

    if (isOpen) {
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.POPUP_NAME,
        SUBSCRIPTION_POPUPS[`DISCOUNT_${discountPercentage}`]
      );
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        SUBSCRIPTION_POPUPS[`DISCOUNT_${discountPercentage}`]
      );

      aggregator.log(
        ANALYTIC_EVENTS.subscription_popup_open.withProperties({
          type: SUBSCRIPTION_POPUPS[`DISCOUNT_${discountPercentage}`],
          page_name: page,
          source,
          slug,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          email,
          user_id: userId,
          user_plan: userPlan,
          device: deviceType,
        })
      );
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isOpen]);

  useEffect(() => {
    if (
      userSubscriptionInfo.isSubscriptionActive ||
      planToDisplay === SubscriptionProductType.STARTER ||
      shouldUseCoupon
    ) {
      setHasInitiatedCheckout(false);
      sessionStorage.removeItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
      );

      return;
    }

    const isStripeReturn =
      sessionStorage.getItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT
      ) === 'true';

    if (
      !userSubscriptionInfo.isStripeFailed &&
      isStripeReturn &&
      !isStripeRedirect
    ) {
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        AddToCartTrigger.CART_ABANDONED
      );

      setHasInitiatedCheckout(true);
      setIsOpen(DialogName.DISCOUNT_MODAL, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isOpen: !shouldUseCoupon && isOpen,
    discountPercentage,
    coupon,
    couponCode,
    handleButtonAnalyticsClick,
    onDialogOpenChange,
    perDayPrice,
    perDayDiscountedPrice,
    isSubscriptionLoading,
  };
};
