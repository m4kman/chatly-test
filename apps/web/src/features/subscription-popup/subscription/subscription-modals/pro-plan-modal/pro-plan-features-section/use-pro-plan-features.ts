import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_ACTION } from '@repo/constants/analytic-events/subscription-popup-action';
import { SUBSCRIPTION_POPUPS } from '@repo/constants/analytic-events/subscription-popup-types';
import { DialogName } from '@repo/constants/dialogs';
import { useAnalyticsContext } from '@repo/contexts/analytics';
import { useDialogStore } from '@repo/stores/dialog-store';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';

import { useCallback } from 'react';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

interface UseProPlanFeaturesParams {
  setIsOpen: (isOpen: boolean) => void;
}

export const useFeaturesSection = ({ setIsOpen }: UseProPlanFeaturesParams) => {
  const { aggregator } = useAnalyticsContext();
  const { deviceType } = useHistoryContext();
  const {
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    page,
    slug,
    userPlan,
  } = useUserAnalyticsInfo();

  const openDialog = useDialogStore((state) => state.openDialog);
  const openSubscriptionPopup = useCallback(() => {
    openDialog(DialogName.SUBSCRIPTION_POPUP);
  }, [openDialog]);

  const handlePricingCtaClick = (
    isBasicToStandard?: boolean,
    isImageGenLimitModal: boolean = false
  ) => {
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
      isImageGenLimitModal
        ? AtcCtaSource.IMAGE_MODAL_DESCRIPTION
        : AtcCtaSource.PRO_MODAL_DESCRIPTION
    );
    setIsOpen(false);
    aggregator.log(
      ANALYTIC_EVENTS[
        isBasicToStandard
          ? 'subscription_basic_to_standard'
          : 'subscription_popup_action'
      ].withProperties({
        email,
        user_id: userId,
        user_account_status: userAccountStatus,
        user_plan_period: userPlanPeriod,
        page_name: page,
        slug,
        type: isBasicToStandard
          ? SUBSCRIPTION_POPUPS.BASIC_TO_STANDARD
          : SUBSCRIPTION_POPUPS.PRO_PLAN,
        trigger:
          sessionStorage.getItem(
            ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER
          ) ?? '',
        action: SUBSCRIPTION_POPUP_ACTION.PRICING_CTA,
        user_plan: userPlan,
        device: deviceType,
        ...extractUtmParamsFromCookies(),
      })
    );

    openSubscriptionPopup();
  };

  return {
    handlePricingCtaClick,
  };
};
