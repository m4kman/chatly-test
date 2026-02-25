import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { SUBSCRIPTION_POPUP_TRIGGERS } from '@repo/constants/analytic-events/subscription-popup-trigger';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useSidebar } from '@/components/sidebar';

export const useUpgradeContainer = () => {
  const openDialog = useDialogStore((state) => state.openDialog);

  const handleClick = () => {
    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
      SUBSCRIPTION_POPUP_TRIGGERS.UPGRADE_BUTTON
    );

    sessionStorage.setItem(
      ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
      AtcCtaSource.UPGRADE_BUTTON
    );

    openDialog(DialogName.PRO_MODAL);
  };

  const { state: sidebarState, openMobile } = useSidebar();

  const isSidebarOpen = sidebarState === 'expanded' || openMobile;
  return {
    isSidebarOpen,
    handleClick,
    openMobile,
  };
};
