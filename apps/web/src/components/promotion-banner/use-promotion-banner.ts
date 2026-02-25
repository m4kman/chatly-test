import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';

import { useEffect, useState } from 'react';
import { useCopyToClipboard } from 'usehooks-ts';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useCoupon } from '@/hooks/use-coupon';

import { useTriggerAuthIfNoUser } from '@/hooks/use-trigger-auth';
import { useUtmModel } from '@/hooks/use-utm-model';
import { getUtmPlan } from '@/utils/utm';
import { toast } from '../toast';

export const usePromotionBanner = () => {
  const promotionBanner = useRemoteConfigStoreContext(
    (state) => state.promotionBanner
  );

  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();

  const { shouldUseCoupon } = useCoupon();
  const [, copy] = useCopyToClipboard();

  const [shouldShowPromotionBanner, setShouldShowPromotionBanner] =
    useState(false);

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const openDialog = useDialogStore((state) => state.openDialog);

  const { isUtmPlanBasic } = getUtmPlan();

  const { isUtmModelFlow } = useUtmModel();

  const onClose = () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PROMOTION_BANNER_CLOSED, 'true');
    setShouldShowPromotionBanner(false);
  };
  const handleCopyCode = () => {
    copy(promotionBanner.popupBanner.coupon ?? '');
    toast.success('Promo code copied to clipboard');
  };

  const handleUpgrade = () => {
    triggerAuthIfNoUser();
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
      AtcCtaSource.VALENTINE_PROMOTION_BANNER
    );
    openDialog(DialogName.PRO_MODAL);
  };

  useEffect(() => {
    setShouldShowPromotionBanner(
      !!(
        promotionBanner.popupBanner.isEnabled &&
        !localStorage.getItem(LOCAL_STORAGE_KEYS.PROMOTION_BANNER_CLOSED) &&
        !isUtmPlanBasic &&
        !isUtmModelFlow &&
        !isSubscriptionActive
      )
    );
  }, [
    promotionBanner,
    shouldUseCoupon,
    isUtmPlanBasic,
    isUtmModelFlow,
    isSubscriptionActive,
  ]);

  return {
    promotionBanner,
    shouldShowPromotionBanner,
    onClose,
    handleCopyCode,
    handleUpgrade,
    coupon: promotionBanner.popupBanner.coupon,
    title: promotionBanner.popupBanner.title,
    description: promotionBanner.popupBanner.description,
    buttonText: promotionBanner.popupBanner.buttonText,
    image: promotionBanner.popupBanner.image,
    shouldUseCoupon,
  };
};
