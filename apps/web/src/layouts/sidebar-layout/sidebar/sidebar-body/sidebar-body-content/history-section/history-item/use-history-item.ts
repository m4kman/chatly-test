import type { KeyboardEvent } from 'react';
import type { Chat } from '@/types/chat-history';
import { DialogName } from '@repo/constants/dialogs';

import { useDialogStore } from '@repo/stores/dialog-store';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FEATURE_ROUTES } from '@/constants/sidebar';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useSingleAndDoubleClick } from '@/hooks/use-single-and-double-click';
import { renameChatTitle, toggleChatPin } from '@/services/chat';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

export const useHistoryItem = ({ chat }: { chat: Chat }) => {
  const [isEditable, setIsEditable] = useState(false);
  const [editableTitle, setEditableTitle] = useState(chat.title);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const isRenamingRef = useRef(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleDialog = useDialogStore((state) => state.toggleDialog);

  const feature = FEATURE_ID_TO_FEATURE_LIST[chat.feature_id];
  const { syncUnifiedChatHistory, setSelectedChatId } = useChatHistoryContext();

  const isCurrentChat = useMemo(() => {
    const currentChatPath = `${FEATURE_ROUTES[feature]}/${chat.chat_id}`;
    return pathname === currentChatPath;
  }, [chat.chat_id, feature, pathname]);

  const { handleClick, handleDoubleClick } = useSingleAndDoubleClick({
    onClick: () => {
      if (!isEditable && !dropdownOpen) {
        router.push(`${FEATURE_ROUTES[feature]}/${chat.chat_id}`);
      }
    },
    onDoubleClick: () => {
      setDropdownOpen(false);
      setIsEditable(true);
    },
  });

  const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setIsEditable(false);
      await renameChatTitle({ chatId: chat.chat_id, title: editableTitle });
      syncUnifiedChatHistory();
    }
    if (e.key === 'Escape') {
      setIsEditable(false);
      setEditableTitle(chat.title);
    }
  };

  const handleRename = () => {
    setDropdownOpen(false);
    isRenamingRef.current = true;
    setIsEditable(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (isRenamingRef.current) {
      isRenamingRef.current = false;
      e.target.focus();
      return;
    }
    setIsEditable(false);
  };

  const handlePin = async () => {
    await toggleChatPin({ chatId: chat.chat_id, pinned: !chat.pinned });
    syncUnifiedChatHistory();
  };

  const handleDelete = () => {
    setSelectedChatId(chat.chat_id);
    toggleDialog(DialogName.CHAT_DELETE_DIALOG);
  };

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isEditable) {
      timeout = setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 0);
    }
    return () => timeout && clearTimeout(timeout);
  }, [isEditable]);

  useEffect(() => {
    router.prefetch(`${FEATURE_ROUTES[feature]}/${chat.chat_id}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chat.chat_id]);

  return {
    isEditable,
    setIsEditable,
    editableTitle,
    setEditableTitle,
    dropdownOpen,
    setDropdownOpen,
    inputRef,
    handleClick,
    handleDoubleClick,
    handleKeyDown,
    handleBlur,
    handleRename,
    handlePin,
    handleDelete,
    isCurrentChat,
  };
};
