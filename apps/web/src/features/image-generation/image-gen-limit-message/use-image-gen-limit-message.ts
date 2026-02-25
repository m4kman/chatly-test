import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import {
  ANALYTICS_SESSION_STORAGE_KEYS,
  SUBSCRIPTION_SESSION_STORAGE_KEYS,
} from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { BillingInterval } from '@repo/constants/subscription';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { SubscriptionProductType } from '@repo/types/subscription';
import { useCallback, useMemo } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { usePromptLimits } from '@/hooks/use-prompt-limits';

export const useImageGenLimitMessage = () => {
  const { loading } = useImageGenContext();
  const { getCreditsLeft } = usePromptLimits();
  const { imageGenModels, externalLinks } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      imageGenModels: state.imageGenModels,
      externalLinks: state.externalLinks,
    }))
  );

  const openDialog = useDialogStore((state) => state.openDialog);

  const { activePlanName, activeStripeBillingInterval } =
    useUserSubscriptionInfo();

  const showLimitMessage = useMemo(() => {
    const leastCreditCount = Math.min(
      ...imageGenModels.map((model) => model.toBeDeductedCredits)
    );

    return getCreditsLeft() < leastCreditCount;
  }, [imageGenModels, getCreditsLeft]);

  const openLimitModal = useCallback(() => {
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
      SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
    );
    sessionStorage.setItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.TRIGGER,
      SUBSCRIPTION_POPUP_TRIGGERS.IMAGE_GENERATION_LIMIT
    );
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
      AtcCtaSource.INSUFFICIENT_CREDITS
    );
    openDialog(DialogName.DAILY_LIMIT);
  }, [openDialog]);

  return {
    shouldShowLimitMessage: showLimitMessage && !loading,
    activePlanName,
    activeStripeBillingInterval,
    openLimitModal,
    isYearlyProPlan:
      activePlanName === SubscriptionProductType.PRO &&
      activeStripeBillingInterval === BillingInterval.YEARLY,
    externalLinks,
  };
};
