import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useUserbackContext } from '@/contexts/userback-context';
import { useLogout } from '@/hooks/auth/use-logout';
import { useGetCreditsInfo } from '@/hooks/subscription/credits/use-get-credits-info';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';

export const useUserProfileDropdown = () => {
  const { user, isExternalUser } = useUserStoreContext(
    useShallow((state) => ({
      user: state.user,
      isExternalUser: state.isExternalUser,
    }))
  );
  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const { isDialogOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen,
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );

  const { totalCredits, subscriptionCredits, topupCredits } =
    useGetCreditsInfo();

  const isOpen = useMemo(
    () => isDialogOpen(DialogName.SETTINGS_DIALOG),
    [isDialogOpen]
  );
  const setIsSettingsModalOpen = useCallback(
    (open: boolean) => setDialogOpen(DialogName.SETTINGS_DIALOG, open),
    [setDialogOpen]
  );

  const openCreditsModal = useCallback(() => {
    if (isExternalUser) {
      window.open(externalLinks.IMAGINE_CREDITS_TOPUP, '_blank');
      return;
    }
    setDialogOpen(DialogName.BUY_CREDITS_MODAL, true);
  }, [setDialogOpen, isExternalUser, externalLinks]);

  const handleManageSubscription = useCallback(() => {
    if (isExternalUser) {
      window.open(externalLinks.IMAGINE_SUBSCRIPTION, '_blank');
      return;
    }
    setDialogOpen(DialogName.SUBSCRIPTION_POPUP, true);
  }, [isExternalUser, setDialogOpen, externalLinks]);

  const logout = useLogout();

  const { userback } = useUserbackContext();

  return {
    user,
    isOpen,
    setIsOpen: setIsSettingsModalOpen,
    logout,
    userback,
    openCreditsModal,
    externalLinks,
    totalCredits,
    subscriptionCredits,
    topupCredits,
    handleManageSubscription,
    isSubscriptionActive,
  };
};
