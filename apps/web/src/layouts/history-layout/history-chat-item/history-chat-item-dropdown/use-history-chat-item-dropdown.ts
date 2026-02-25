import { useCallback } from 'react';

import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useIsLaptop } from '@/hooks/media-query';

import { useChatDeleteDialog } from '../../common/use-chat-delete-dialog';

export const useHistoryChatItemDropdown = (toggleId: (id: string) => void) => {
  const { setSelectedChatId } = useChatHistoryContext();
  const isLaptop = useIsLaptop();
  const { toggleDialog } = useChatDeleteDialog();

  const onSelect = useCallback(
    (chatId: string) => (e: React.MouseEvent) => {
      e.stopPropagation();
      toggleId(chatId);
    },
    [toggleId]
  );

  const onDelete = useCallback(
    (chatId: string) => (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedChatId(chatId);
      toggleDialog();
    },
    [setSelectedChatId, toggleDialog]
  );

  return {
    setSelectedChatId,
    isLaptop,
    onSelect,
    onDelete,
  };
};
