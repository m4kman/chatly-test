import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useSidebar } from '@/components/sidebar';
import { SettingsSidebarTabs } from '@/features/settings/settings.constants';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserStoreContext } from '@/stores/user-store';

export const useUserProfile = () => {
  const [settingsTab, setSettingsTab] = useState<SettingsSidebarTabs>(
    SettingsSidebarTabs.ACCOUNT
  );

  const user = useUserStoreContext((state) => state.user);
  const { getCreditsLeft } = usePromptLimits();
  const { isOpen, setIsOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.SETTINGS_DIALOG),
      setIsOpen: state.setDialogOpen,
    }))
  );
  const setIsSettingsDialogOpen = useCallback(
    (open: boolean) => setIsOpen(DialogName.SETTINGS_DIALOG, open),
    [setIsOpen]
  );

  const { state: sidebarState, openMobile } = useSidebar();

  const isSidebarOpen = sidebarState === 'expanded' || openMobile;

  const credits = useMemo(() => getCreditsLeft(), [getCreditsLeft]);

  const { isSubscriptionActive } = useUserSubscriptionInfo();

  return {
    user,
    isSubscriptionActive,
    isOpen,
    setIsOpen: setIsSettingsDialogOpen,
    isSidebarOpen,
    sidebarState,
    openMobile,
    settingsTab,
    setSettingsTab,
    credits,
  };
};
