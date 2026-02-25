import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';

export const useClearChatCta = () => {
  const [isClearingChat, setIsClearingChat] = useState(false);
  const { flushChatHistoryHandler, loading } = useDocsChatContext();
  const { isClearChatDialogOpen, toggleDialog } = useDialogStore(
    useShallow((state) => ({
      isClearChatDialogOpen: state.isDialogOpen(DialogName.CLEAR_DOCS_CHAT),
      toggleDialog: state.toggleDialog,
    }))
  );

  const toggleClearChatDialog = useCallback(
    () => toggleDialog(DialogName.CLEAR_DOCS_CHAT),
    [toggleDialog]
  );

  const handleFlushChat = useCallback(async () => {
    setIsClearingChat(true);
    await flushChatHistoryHandler();
    setIsClearingChat(false);
    if (isClearChatDialogOpen) toggleClearChatDialog();
  }, [flushChatHistoryHandler, toggleClearChatDialog, isClearChatDialogOpen]);

  return {
    handleFlushChat,
    isClearChatDialogOpen,
    toggleClearChatDialog,
    isClearingChat,
    isGenerating: loading,
  };
};
