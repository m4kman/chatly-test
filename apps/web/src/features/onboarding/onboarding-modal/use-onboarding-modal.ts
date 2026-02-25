import { CTA_SOURCES } from '@repo/constants/analytic-events/cta-sources';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { TooltipPopoverName } from '@repo/constants/tooltip-popovers';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useTooltipStore } from '@repo/stores/tooltip-store';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useOnboardingModalStore } from '@/stores/onboarding-modal-store';

export const useOnboardingModal = () => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const router = useRouter();
  const onboardingModal = useOnboardingModalStore(
    (state) => state.onboardingModal
  );
  const { isSubscriptionLoading } = useUserSubscriptionInfo();
  const { isOnboardingModalOpen, closeDialog } = useDialogStore(
    useShallow((state) => ({
      isOnboardingModalOpen: state.isDialogOpen(DialogName.ONBOARDING_MODAL),
      closeDialog: state.closeDialog,
    }))
  );
  const closeOnboardingModal = useCallback(
    () => closeDialog(DialogName.ONBOARDING_MODAL),
    [closeDialog]
  );

  const setTooltipOpen = useTooltipStore((state) => state.setTooltipOpen);

  const handleFinalBtnClick = () => {
    if (onboardingModal?.redirectHref) {
      const searchParams = window.location.search;
      const currentSearchParams = new URLSearchParams(searchParams);

      router.push(
        `${onboardingModal.redirectHref}?${currentSearchParams.toString()}`
      );
      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.SE_GENERATION_CTA_SOURCE,
        CTA_SOURCES.ONBOARDING_MODAL
      );
      setTooltipOpen(TooltipPopoverName.APP_DOWNLOAD, false);
    }
    closeOnboardingModal();
  };

  useEffect(() => {
    setCurrentItemIndex(0);
  }, [onboardingModal?.key]);

  return {
    loading: isSubscriptionLoading,
    currentItemIndex,
    setCurrentItemIndex,
    isOnboardingModalOpen,
    closeOnboardingModal,
    handleFinalBtnClick,
    onboardingModalItems: onboardingModal?.items ?? [],
  };
};
