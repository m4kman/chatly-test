import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES, SEO_LANDING_PAGES } from '@repo/constants/routes';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { usePathname } from 'next/navigation';

import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUtmModel } from '@/hooks/use-utm-model';
import { useOnboardingModalStore } from '@/stores/onboarding-modal-store';
import { useUserStoreContext } from '@/stores/user-store';

export const useHandleOnboardingModal = () => {
  const pathname = usePathname();
  const { isUtmModelFlow } = useUtmModel();
  const { isSubscriptionLoading } = useUserSubscriptionInfo();
  const onboardingModal = useRemoteConfigStoreContext(
    (state) => state.onboardingModal
  );
  const isExternalUser = useUserStoreContext((state) => state.isExternalUser);
  const { openOnboardingModal, isOnboardingModalOpen, closeDialog } =
    useDialogStore(
      useShallow((state) => ({
        openOnboardingModal: state.openDialog,
        isOnboardingModalOpen: state.isDialogOpen(DialogName.ONBOARDING_MODAL),
        closeDialog: state.closeDialog,
      }))
    );
  const { onboardingModalConfig, setOnboardingModal, clearOnboardingModal } =
    useOnboardingModalStore(
      useShallow((state) => ({
        onboardingModalConfig: state.onboardingModal,
        setOnboardingModal: state.setOnboardingModal,
        clearOnboardingModal: state.clearOnboardingModal,
      }))
    );

  const shouldNotShowOnboardingModal =
    ABSOLUTE_ROUTES.LANDING_PAGE === pathname ||
    ABSOLUTE_ROUTES.AUTH === pathname ||
    SEO_LANDING_PAGES.some((page) => pathname.includes(page)) ||
    isUtmModelFlow;

  useEffect(() => {
    if (shouldNotShowOnboardingModal) return;

    const routeMatchedFeatureModal = onboardingModal.feature.find(
      (feature) => feature.path === pathname
    );
    const routeMatchedMergerModal =
      onboardingModal.merger.path === pathname ? onboardingModal.merger : null;

    const currentOnboardingModal = isExternalUser
      ? routeMatchedMergerModal
      : routeMatchedFeatureModal;

    const hasAlreadySeenModal = currentOnboardingModal
      ? localStorage.getItem(currentOnboardingModal.key) === 'true'
      : false;

    if (!currentOnboardingModal || hasAlreadySeenModal) {
      closeDialog(DialogName.ONBOARDING_MODAL);
      clearOnboardingModal();
      return;
    }

    setOnboardingModal(currentOnboardingModal);
    openOnboardingModal(DialogName.ONBOARDING_MODAL);
  }, [
    pathname,
    shouldNotShowOnboardingModal,
    onboardingModal,
    isExternalUser,
    openOnboardingModal,
    closeDialog,
    setOnboardingModal,
    clearOnboardingModal,
  ]);

  useEffect(() => {
    if (shouldNotShowOnboardingModal) {
      closeDialog(DialogName.ONBOARDING_MODAL);
      clearOnboardingModal();
    }
  }, [shouldNotShowOnboardingModal, closeDialog, clearOnboardingModal]);

  useEffect(() => {
    if (
      isSubscriptionLoading ||
      !isOnboardingModalOpen ||
      !onboardingModalConfig
    )
      return;

    localStorage.setItem(onboardingModalConfig.key, 'true');
  }, [isOnboardingModalOpen, onboardingModalConfig, isSubscriptionLoading]);

  return null;
};
