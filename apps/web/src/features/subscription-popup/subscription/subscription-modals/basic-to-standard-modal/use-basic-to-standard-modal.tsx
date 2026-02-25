import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_ACTION } from '@repo/constants/analytic-events/subscription-popup-action';
import { SUBSCRIPTION_POPUPS } from '@repo/constants/analytic-events/subscription-popup-types';
import { DialogName } from '@repo/constants/dialogs';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { BillingInterval } from '@repo/constants/subscription';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useShallow } from 'zustand/shallow';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useIsOrganizationOwner } from '@/hooks/organization/use-is-organization-owner';

import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';
import { useUserStoreContext } from '@/stores/user-store';
import { useUpgradePlanSection } from '../common/upgrade-plan-section/use-upgrade-plan';
import { useFeaturesSection } from '../pro-plan-modal/pro-plan-features-section/use-pro-plan-features';

export const useBasicToStandardModal = () => {
  const {
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useIsOrganizationOwner();
  const [activeTab, setActiveTab] = useState(BillingInterval.YEARLY);
  const { isOpen, setIsOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.BASIC_TO_STANDARD_MODAL),
      setIsOpen: state.setDialogOpen,
    }))
  );
  const setIsBasicToStandardModalOpen = useCallback(
    (open: boolean) => setIsOpen(DialogName.BASIC_TO_STANDARD_MODAL, open),
    [setIsOpen]
  );
  const searchParams = useSearchParams();

  const pathname = usePathname();

  const { handlePricingCtaClick } = useFeaturesSection({
    setIsOpen: setIsBasicToStandardModalOpen,
  });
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
  const { aggregator } = useAnalyticsContext();

  const subscription = useUserStoreContext((state) => state.subscription);

  const { subscriptionBasicToStandardModal, discountPercentages } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        subscriptionBasicToStandardModal:
          state.subscriptionBasicToStandardModal,
        discountPercentages: state.discountPercentages,
      }))
    );
  const { handleContinueButtonClick, isLoading, subscriptionItems } =
    useUpgradePlanSection({
      isOpen: true,
      currentlySelectedItem: activeTab,
      setCurrentlySelectedItem: setActiveTab,
      planType: SubscriptionProductType.STANDARD,
    });

  const { getSubscribedUserPackageCredits } = usePromptLimits();

  const currentSubscriptionItem = subscriptionItems.find(
    (item) => item.billingInterval === activeTab
  );

  const currentPackage = subscription?.stripe;

  const limits = getSubscribedUserPackageCredits();

  const features = subscriptionBasicToStandardModal.features.map((feature) => {
    if (feature.includes('{imageCount}')) {
      return feature.replace(
        '{imageCount}',
        `${Math.floor(Number(limits ?? 0))}`
      );
    }

    return feature;
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      aggregator.log(
        ANALYTIC_EVENTS.subscription_basic_to_standard.withProperties({
          email,
          user_id: userId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          page_name: page,
          source,
          slug,
          type: SUBSCRIPTION_POPUPS.BASIC_TO_STANDARD,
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
    setIsBasicToStandardModalOpen(false);
  };

  // effect to close the basic to standard modal after successful sub upgrade
  useEffect(() => {
    if (
      isOpen &&
      searchParams.get(SEARCH_PARAM_KEYS.SUBSCRIPTION_SUCCESS) === 'true'
    ) {
      const url = new URL(window.location.href);
      url.searchParams.delete(SEARCH_PARAM_KEYS.SUBSCRIPTION_SUCCESS);
      window.history.replaceState(null, '', url.toString());
      setIsBasicToStandardModalOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setIsOpen, isOpen, pathname]);

  return {
    features,
    handleContinueButtonClick,
    isLoading,
    models: subscriptionBasicToStandardModal.models,
    activeTab,
    setActiveTab,
    currentSubscriptionItem,
    currentPackage,
    discountPercentages,
    isOpen,
    handleOpenChange,
    handlePricingCtaClick,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  };
};
