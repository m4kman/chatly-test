import type {
  StripePrice,
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
} from '@repo/types/subscription';
import type { TransformedSubscriptionPlans } from '@/utils/subscription';
import { AddToCartTrigger } from '@repo/constants/analytic-events/add-to-cart-trigger';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { PageName } from '@repo/constants/analytic-events/page-name';
import { PURCHASE_TRIGGERS } from '@repo/constants/analytic-events/purchase-trigger';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { BillingInterval } from '@repo/constants/subscription';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { clientEnv } from '@repo/env/client';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionBusinessType } from '@repo/types/subscription';

import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useEffect, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useOrganizationContext } from '@/contexts/organization-context';
import {
  useCancelUpgradeOrDowngrade,
  useChangePlanTo,
  useCheckoutToPayment,
  useGetChurnkeyHash,
  useGoToStripeBilling,
} from '@/hooks/payment/subscription';
import { useCoupon } from '@/hooks/use-coupon';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useRevalidateSubscription } from '@/hooks/use-revalidate-subscription';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

import { useUserStoreContext } from '@/stores/user-store';
import { getUserPlanPeriod } from '@/utils/analytic-events/user-analytics';
import { navigateToSignInWithStripeRedirect } from '@/utils/auth/navigation';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';
import { useActiveSubscriptionPlan } from './active-subscription-plan/use-active-subscription-plan';

export const useSubscription = () => {
  const [billingIntervalTab, setBillingIntervalTab] = useState(
    BillingInterval.YEARLY
  );
  const [isTeamPlan, setIsTeamPlan] = useState(false);

  const handlePlanTypeToggle = (checked: boolean) => {
    setIsTeamPlan(checked);
  };

  const handleTabChange = (value: BillingInterval) => {
    const tab = value;
    setBillingIntervalTab(tab);
  };

  const { data, isLoading } = useGetSubscriptionPlans();

  const { selectedOrganization } = useOrganizationContext();

  const transformedData = useMemo<
    TransformedSubscriptionPlans | undefined
  >(() => {
    if (!data) return undefined;

    return Object.entries(data).reduce<TransformedSubscriptionPlans>(
      (acc, [key, value]) => {
        return {
          ...acc,
          [key]: value.filter((item) =>
            isTeamPlan
              ? item.businessType === SubscriptionBusinessType.ENTERPRISE
              : item.businessType === SubscriptionBusinessType.INDIVIDUAL
          ),
        };
      },
      {} as TransformedSubscriptionPlans
    );
  }, [data, isTeamPlan]);

  const isDialogOpen = useDialogStore((state) => state.isDialogOpen);

  const isSubsciptionDialogOpen = useMemo(() => {
    return isDialogOpen(DialogName.SUBSCRIPTION_POPUP);
  }, [isDialogOpen]);

  const { mutateAsync: changePlanTo } = useChangePlanTo();

  const { mutateAsync: cancelUpgradeOrDowngradeMutation } =
    useCancelUpgradeOrDowngrade();

  const { user, subscription, hasSharedStripe } = useUserStoreContext(
    useShallow((state) => ({
      user: state.user,
      subscription: state.subscription,
      hasSharedStripe: state.hasSharedStripe,
    }))
  );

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

  const activePlanData = useActiveSubscriptionPlan();
  const { revalidate: revalidateSubscription } = useRevalidateSubscription();
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );

  const { data: churnkeyHash } = useGetChurnkeyHash();

  const shouldShowCancelButton =
    activePlanData.isActive && !activePlanData.isFailed;

  const checkoutToPaymentMutation = useCheckoutToPayment();

  const {
    couponDetails,
    discountPercentages,
    shouldUseCoupon,
    discountBadgeValues,
  } = useCoupon();
  const goToStripeBillingMutation = useGoToStripeBilling();
  const { deviceType } = useHistoryContext();
  const handleEventsLogic = (currentPriceItem: StripePrice) => {
    const addToCartTrigger =
      (sessionStorage.getItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER
      ) as AddToCartTrigger) ?? AddToCartTrigger.UPGRADE_BUTTON;
    const planPeriodClicked = getUserPlanPeriod({
      billingInterval: currentPriceItem.billingInterval,
    });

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
        amount: currentPriceItem.price,
        currency: currentPriceItem.currency,
        plan_period_clicked: planPeriodClicked,
        trigger: addToCartTrigger,
        atc_cta_source: atcCtaSource,
        model_name: modelName,
        page_name: page,
        slug,
        source,
        email,
        user_id: userId,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        user_plan: userPlan,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );
  };

  const handleSubscriptionItemClick =
    (
      currentPriceItem: StripePrice,
      labelWithoutFail: SubscriptionPlanItemLabel
    ) =>
    async () => {
      handleEventsLogic(currentPriceItem);

      try {
        switch (labelWithoutFail) {
          case 'Subscribe': {
            sessionStorage.setItem(
              SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT,
              'true'
            );

            await checkoutToPaymentMutation.mutateAsync(
              {
                priceId: currentPriceItem.stripePriceId,
                device: deviceType,
                coupon: couponDetails?.couponCode ?? '',
                cancelRedirectSearchParams: {
                  openGlobalModal: 'subscriptionPopup',
                },
              },
              {
                onSuccess: handleRedirectSuccess,
                onError: handleRedirectError,
              }
            );
            break;
          }

          case 'Subscribed':
            if (activePlanData.isFailed) {
              await goToStripeBillingMutation.mutateAsync(undefined, {
                onSuccess: handleRedirectSuccess,
                onError: handleRedirectError,
              });
            }
            break;

          case 'Downgrade':
          case 'Upgrade':
            if (activePlanData.isFailed) {
              await checkoutToPaymentMutation.mutateAsync(
                {
                  priceId: currentPriceItem.stripePriceId,
                  cancelRedirectSearchParams: {
                    openGlobalModal: 'subscriptionPopup',
                  },
                  device: deviceType,
                },
                {
                  onSuccess: handleRedirectSuccess,
                  onError: handleRedirectError,
                }
              );
            }
            break;

          default:
            break;
        }
      } catch {
        handleRedirectError("Couldn't redirect to payment page");
      }
    };

  const getOnClickHandler = (
    currentPriceItem: SubscriptionPlanItemType,
    labelWithoutFail: SubscriptionPlanItemLabel
  ) =>
    user
      ? handleSubscriptionItemClick(currentPriceItem, labelWithoutFail)
      : async () =>
          navigateToSignInWithStripeRedirect({
            priceId: currentPriceItem.stripePriceId,
            quantity: 1,
          });

  useEffect(() => {
    if (isSubsciptionDialogOpen)
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        PURCHASE_TRIGGERS.PRICING_PLAN
      );

    if (page === PageName.LANDING_PAGE)
      sessionStorage.setItem(
        SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
        PURCHASE_TRIGGERS.LANDING_PAGE
      );
  }, [isSubsciptionDialogOpen, page]);

  const scrollToPlanFeaturesComparison = () => {
    const planFeaturesComparison = document.getElementById(
      'plan-features-comaprison'
    );
    if (planFeaturesComparison) {
      planFeaturesComparison.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCancelSubscription = () => {
    window.churnkey?.init('show', {
      authHash: churnkeyHash?.result.churnkeyHash ?? '',
      customerId: churnkeyHash?.result.stripeCustomerId,
      subscriptionId: subscription?.stripe?.stripeSubscriptionId,
      appId: hasSharedStripe
        ? clientEnv.NEXT_PUBLIC_IMAGINE_CHURNKEY_APP_ID
        : clientEnv.NEXT_PUBLIC_CHATLY_CHURNKEY_APP_ID,
      mode: clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT ? 'live' : 'test',
      provider: 'stripe',
      record: true,
      onPause: revalidateSubscription,
      onCancel: revalidateSubscription,
      onPlanChange: revalidateSubscription,
      handlePlanChange: async (_, options) => {
        if (activePlanData.isPendingPlanChange) {
          await cancelUpgradeOrDowngradeMutation(undefined, {
            onSuccess: revalidateSubscription,
          });
        }

        await changePlanTo({
          priceId: options.plan.id,
          orgId: selectedOrganization?.id ?? '',
        });
      },
      handleSupportRequest: () => {
        window.open(`mailto:${externalLinks.SUPPORT_EMAIL}`, '_blank');
      },
      onClose: () => {
        window.churnkey?.clearState();
      },
    });
  };

  return {
    billingIntervalTab,
    handleTabChange,
    transformedData,
    shouldShowError: !data,
    isLoading,
    getOnClickHandler,
    scrollToPlanFeaturesComparison,
    discountPercentages,
    shouldApplyDiscount: shouldUseCoupon,
    shouldShowCancelButton,
    handleCancelSubscription,
    activePlanData,
    discountBadgeValues,
    isTeamPlan,
    handlePlanTypeToggle,
  };
};
