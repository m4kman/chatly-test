import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useChatDeleteDialog = () => {
  const { isDialogOpen, toggleDialog } = useDialogStore(
    useShallow((state) => ({
      isDialogOpen: state.isDialogOpen(DialogName.CHAT_DELETE_DIALOG),
      toggleDialog: state.toggleDialog,
    }))
  );

  const toggleChatDeleteDialog = useCallback(() => {
    toggleDialog(DialogName.CHAT_DELETE_DIALOG);
  }, [toggleDialog]);

  return { isDialogOpen, toggleDialog: toggleChatDeleteDialog };
};
