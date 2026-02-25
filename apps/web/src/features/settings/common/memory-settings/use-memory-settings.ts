import { DialogName } from '@repo/constants/dialogs';

import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { toast } from '@/components/toast';
import { useGetMemories } from '@/hooks/memory';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUpdateUserSettings } from '@/hooks/user';
import { useUserStoreContext } from '@/stores/user-store';

interface UseMemorySettingsProps {
  onClose: () => void;
}

// ! verify this
export const useMemorySettings = ({ onClose }: UseMemorySettingsProps) => {
  const { user, setUser } = useUserStoreContext(
    useShallow((state) => ({
      user: state.user,
      setUser: state.setUser,
    }))
  );
  const initialMemoryEnabled = user?.settings.memoriesEnabled ?? false;
  const [memoryEnabled, setMemoryEnabledState] = useState(
    () => initialMemoryEnabled
  );
  const [isDirty, setIsDirty] = useState(false);

  const setMemoryEnabled = useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      setMemoryEnabledState((prev) => {
        const next = typeof value === 'function' ? value(prev) : value;
        setIsDirty(next !== initialMemoryEnabled);
        return next;
      });
    },
    [initialMemoryEnabled]
  );

  const { mutate: updateSettings } = useUpdateUserSettings();
  const { data: memories } = useGetMemories();
  const openDialog = useDialogStore((state) => state.openDialog);
  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const handleSave = useCallback(() => {
    if (!user) return;

    setUser({
      ...user,
      settings: { ...user.settings, memoriesEnabled: memoryEnabled },
    });
    updateSettings(
      { memoryEnabled },
      {
        onSuccess: () => {
          toast.success('Memory toggled successfully.');
          onClose();
        },
      }
    );
    setIsDirty(false);
  }, [memoryEnabled, updateSettings, user, setUser, onClose]);

  const handleOpenManageMemories = useCallback(() => {
    openDialog(DialogName.MANAGE_MEMORIES);
  }, [openDialog]);

  return {
    memoryEnabled,
    setMemoryEnabled,
    isDirty,
    memories,
    handleSave,
    handleOpenManageMemories,
    isSubscriptionActive,
  };
};
