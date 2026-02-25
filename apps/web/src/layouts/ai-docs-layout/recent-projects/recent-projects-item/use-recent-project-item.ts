import type { FeatureList } from '@repo/constants/features';
import type { KeyboardEvent } from 'react';
import type { PinnedChats } from '@/hooks/chats/chats.types';
import { DialogName } from '@repo/constants/dialogs';
import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { FEATURE_ROUTES } from '@repo/constants/sidebar';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useSingleAndDoubleClick } from '@/hooks/use-single-and-double-click';
import { renameChatTitle, toggleChatPin } from '@/services/chat';

export const useRecentProjectItem = ({
  title,
  chatId,
  group,
  isPinned,
  feature,
}: {
  title: string;
  chatId: string;
  group: string;
  isPinned: boolean;
  feature: FeatureList;
}) => {
  const [isEditable, setIsEditable] = useState(false);
  const [editableTitle, setEditableTitle] = useState(title);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { toggleDeleteDialog, closeHistoryPopover } = useDialogStore(
    useShallow((state) => ({
      toggleDeleteDialog: state.toggleDialog,
      closeHistoryPopover: state.closeDialog,
    }))
  );

  const { syncUnifiedChatHistory, setSelectedChatId } = useChatHistoryContext();

  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const params = useParams();

  const { handleClick, handleDoubleClick } = useSingleAndDoubleClick({
    onClick: async () => {
      if (!isEditable && !dropdownOpen) {
        closeHistoryPopover(DialogName.HISTORY_POPOVER);
        router.push(`${FEATURE_ROUTES[feature]}/${chatId}`);
      }
    },
    onDoubleClick: () => {
      setDropdownOpen(false);
      setIsEditable(true);
    },
  });

  const handleKeyDown = async (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      e.stopPropagation();
      setIsEditable(false);

      if (group === 'Pinned') {
        const pinnedChats = localStorage.getItem(
          LOCAL_STORAGE_KEYS.PINNED_CHATS
        );
        const parsedChats = JSON.parse(pinnedChats ?? '[]');
        const updatedChats = parsedChats.map((chat: PinnedChats) => {
          if (chat.chatId === chatId) {
            return { chatId, title: editableTitle };
          }
          return chat;
        });
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.PINNED_CHATS,
          JSON.stringify(updatedChats)
        );
      }

      await renameChatTitle({ chatId, title: editableTitle });
      syncUnifiedChatHistory();
    }
  };

  const handlePin = async () => {
    await toggleChatPin({ chatId, pinned: !isPinned });
    syncUnifiedChatHistory();
  };

  const handleRename = () => {
    setDropdownOpen(false);
    setIsEditable(true);
  };

  const handleDelete = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedChatId(chatId);
    toggleDeleteDialog(DialogName.CHAT_DELETE_DIALOG);
  };

  const handleDuplicate = () => {
    // handleDuplicateChat(htmlBody);
  };

  useEffect(() => {
    if (isEditable) {
      inputRef.current?.focus();
    }
  }, [isEditable]);

  useEffect(() => {
    router.prefetch(`${ABSOLUTE_ROUTES.CHAT}/${chatId}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId]);

  return {
    isEditable,
    setIsEditable,
    editableTitle,
    setEditableTitle,
    dropdownOpen,
    setDropdownOpen,
    inputRef,
    handleClick,
    handleKeyDown,
    handleDuplicate,
    handlePin,
    toggleDeleteDialog,
    handleDoubleClick,
    handleRename,
    handleDelete,
    isCurrentChat: chatId === params.id,
    isPinned,
  };
};
