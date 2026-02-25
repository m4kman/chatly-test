import type { UseUpgradePlanSectionParams } from './upgrade-plan-section.types';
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
import { BillingInterval } from '@repo/constants/subscription';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { usePathname, useRouter } from 'next/navigation';

import { useEffect, useMemo, useState } from 'react';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useIsOrganizationOwner } from '@/hooks/organization/use-is-organization-owner';
import { useCheckoutToPayment } from '@/hooks/payment/subscription';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCoupon } from '@/hooks/use-coupon';
import { useCurrentPageRedirectUrl } from '@/hooks/use-current-page-redirect-url';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';

import { useProModalSubscription } from '@/hooks/use-pro-modal-subscription';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { getUserPlanPeriod } from '@/utils/analytic-events/user-analytics';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';

export const useUpgradePlanSection = ({
  isOpen,
  currentlySelectedItem,
  setCurrentlySelectedItem,
  planType,
}: UseUpgradePlanSectionParams) => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useIsOrganizationOwner();

  const { isEnabled } = useRemoteConfigStoreContext(
    (state) => state.subscriptionGrowthProModal
  );

  const setDialogOpen = useDialogStore((state) => state.setDialogOpen);
  const { planToDisplay } = useProModalSubscription();
  const router = useRouter();
  const pathname = usePathname();

  const { data: subscriptions } = useGetSubscriptionPlans();

  const subscriptionItems = useMemo(
    () =>
      Object.values(subscriptions ?? {})
        .flat()
        .filter((item) => item.type === (planType ?? planToDisplay)),
    [subscriptions, planType, planToDisplay]
  );

  const { activePlanName, isSubscriptionActive } = useUserSubscriptionInfo();

  const discountPercentages = useRemoteConfigStoreContext(
    (state) => state.discountPercentages
  );

  const { getRedirectUrl } = useCurrentPageRedirectUrl();
  const { deviceType } = useHistoryContext();
  const { mutate: checkoutToPayment, isPending: isCheckoutPending } =
    useCheckoutToPayment();

  const { aggregator } = useAnalyticsContext();

  const {
    source,
    email,
    userId,
    page,
    userAccountStatus,
    userPlanPeriod,
    slug,
  } = useUserAnalyticsInfo();

  const { couponDetails } = useCoupon();

  const handleContinueButtonClick = (isBasicToStandard?: boolean) => {
    setIsLoading(true);
    const subscriptionPlan = subscriptionItems.find(
      (item) => item.billingInterval === currentlySelectedItem
    );
    if (!subscriptionPlan) return;

    const planPeriodClicked = getUserPlanPeriod({
      billingInterval: subscriptionPlan.billingInterval,
    });

    const popupType = isBasicToStandard
      ? SUBSCRIPTION_POPUPS.BASIC_TO_STANDARD
      : (sessionStorage.getItem(SUBSCRIPTION_SESSION_STORAGE_KEYS.POPUP_NAME) ??
        '');

    const addToCartTrigger =
      (sessionStorage.getItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER
      ) as AddToCartTrigger) ?? AddToCartTrigger.PRO_PLAN;

    aggregator.log(
      ANALYTIC_EVENTS[
        isBasicToStandard
          ? 'subscription_basic_to_standard'
          : 'subscription_popup_action'
      ].withProperties({
        email,
        user_id: userId,
        page_name: page,
        slug,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        type: popupType,
        trigger:
          sessionStorage.getItem(
            ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
          ) ?? '',
        action: SUBSCRIPTION_POPUP_ACTION.SUBSCRIBE,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );

    const atcCtaSource =
      (sessionStorage.getItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE
      ) as AtcCtaSource) ?? AtcCtaSource.SESSION_START;

    const modelName =
      atcCtaSource === AtcCtaSource.PRO_MODELS
        ? (sessionStorage.getItem(ANALYTICS_SESSION_STORAGE_KEYS.MODEL_NAME) ??
          '')
        : '';

    aggregator.log(
      ANALYTIC_EVENTS.add_to_cart.withProperties({
        email,
        user_id: userId,
        page_name: page,
        slug,
        source,
        atc_cta_source: atcCtaSource,
        model_name: modelName,
        currency: subscriptionPlan.currency,
        amount: subscriptionPlan.price,
        trigger: addToCartTrigger,
        plan_period_clicked: planPeriodClicked,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );

    sessionStorage.setItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT,
      'true'
    );

    if (!isSubscriptionActive) {
      checkoutToPayment(
        {
          priceId: subscriptionPlan.stripePriceId,
          device: deviceType,
          coupon: couponDetails?.couponCode ?? '',
        },
        {
          onSuccess: (responseData) => {
            handleRedirectSuccess(responseData);
          },
          onError: (error) => {
            handleRedirectError(error);
          },
        }
      );
      return;
    }

    router.push(
      `${ABSOLUTE_ROUTES.SWITCH_PLAN}?priceId=${encodeURIComponent(
        subscriptionPlan.stripePriceId
      )}&redirect=${getRedirectUrl()}`
    );
  };

  useEffect(() => {
    if (pathname !== ABSOLUTE_ROUTES.SWITCH_PLAN) {
      setIsLoading(false);
    }

    if (activePlanName === SubscriptionProductType.STANDARD) {
      setDialogOpen(DialogName.PRO_MODAL, false);
    }
  }, [pathname, activePlanName, setDialogOpen]);

  useEffect(() => {
    if (isOpen) {
      setCurrentlySelectedItem(BillingInterval.QUARTERLY);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return {
    currentlySelectedItem,
    discountPercentages,
    handleContinueButtonClick,
    setCurrentlySelectedItem,
    isLoading: isLoading || isCheckoutPending,
    subscriptionItems,
    isSubscriptionGrowthProModalEnabled: isEnabled,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  };
};
