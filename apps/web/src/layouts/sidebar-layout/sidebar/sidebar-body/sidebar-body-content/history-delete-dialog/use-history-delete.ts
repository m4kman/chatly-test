import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';

import { useDialogStore } from '@repo/stores/dialog-store';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { toast } from '@/components/toast';
import { FEATURE_ROUTES } from '@/constants/sidebar';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useBulkDeleteChats, useDeleteChat } from '@/hooks/chats';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';
import { isChatInHistory } from '@/utils/history';

export const useHistoryDeleteDialog = () => {
  const {
    syncUnifiedChatHistory,
    selectedChatId,
    chatHistory,
    selectedIds,
    setSelectedIds,
  } = useChatHistoryContext();
  const router = useRouter();

  const { isChatDeleteDialogOpen, toggleDialog } = useDialogStore(
    useShallow((state) => ({
      isChatDeleteDialogOpen: state.isDialogOpen(DialogName.CHAT_DELETE_DIALOG),
      toggleDialog: state.toggleDialog,
    }))
  );

  const toggleChatDeleteDialog = useCallback(
    () => toggleDialog(DialogName.CHAT_DELETE_DIALOG),
    [toggleDialog]
  );

  const { id: currentChatId } = useParams();

  const deleteChatMutation = useDeleteChat();
  const bulkDeleteChatMutation = useBulkDeleteChats();

  const chat = isChatInHistory({
    chatId: selectedChatId ?? '',
    chatHistory,
  });

  const handleChatDelete = async () => {
    if (selectedChatId) {
      await deleteChatMutation.mutateAsync(selectedChatId, {
        onSuccess: () => {
          syncUnifiedChatHistory();
          if (currentChatId === selectedChatId) {
            router.push(
              FEATURE_ROUTES[FEATURE_ID_TO_FEATURE_LIST[chat?.feature_id ?? 0]]
            );
          }
        },
        onError: () => {
          toast.error('Failed to delete chat');
        },
      });
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedIds.length) return;

    await bulkDeleteChatMutation.mutateAsync(selectedIds, {
      onSuccess: () => {
        syncUnifiedChatHistory();
        setSelectedIds([]);
      },
      onError: () => {
        toast.error('Failed to delete selected chats');
      },
    });
  };

  const deleteDescription = useMemo(() => {
    const isBulk = selectedIds.length > 1;

    if (!isBulk) {
      return FEATURE_ID_TO_FEATURE_LIST[chat?.feature_id ?? 100] ===
        FeatureList.IMAGE_GENERATION
        ? 'This will permanently delete this chat and all images inside it. This action cannot be undone.'
        : 'Are you certain you wish to delete? This chat will be permanently removed and cannot be recovered.';
    }

    const hasImageGenerationChat = chatHistory.some(
      (c) =>
        selectedIds.includes(c.chat_id) &&
        FEATURE_ID_TO_FEATURE_LIST[c.feature_id] ===
          FeatureList.IMAGE_GENERATION
    );

    return hasImageGenerationChat
      ? 'This will permanently delete the selected chats and all images inside them. This action cannot be undone.'
      : 'Are you certain you wish to delete the selected chats? They will be permanently removed and cannot be recovered.';
  }, [selectedIds, chat?.feature_id, chatHistory]);

  return {
    handleChatDelete,
    deleteDescription,
    handleBulkDelete,
    isBulk: selectedIds.length > 1,
    toggleChatDeleteDialog,
    isChatDeleteDialogOpen,
  };
};
