import type { KeyboardEvent, RefObject } from 'react';
import type { PinnedChats } from '@/hooks/chats/chats.types';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';

import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { CloudSuccessIcon } from '@repo/icons/cloud-success';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useMutationState } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useIsClient, useOnClickOutside } from 'usehooks-ts';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useIsDesktopSmall } from '@/hooks/media-query';
import { DocsRevisionMutationKeys } from '@/hooks/use-docs-revisions/use-docs-revisions.constant';
import { renameChatTitle } from '@/services/chat';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

export const useTitleBar = () => {
  const { id: chatId } = useDocsChatContext();
  const { chatHistory, syncUnifiedChatHistory } = useChatHistoryContext();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isUpdatingTitle, setIsUpdatingTitle] = useState(false);

  const docsHistory = useMemo(() => {
    return chatHistory.filter(
      (chat) =>
        FEATURE_ID_TO_FEATURE_LIST[chat.feature_id] === FeatureList.AI_DOCS
    );
  }, [chatHistory]);

  const currentChat = useMemo(() => {
    return Object.values(docsHistory)
      .flat()
      .find((chat) => chat.chat_id === chatId);
  }, [docsHistory, chatId]);

  const [title, setTitle] = useState(currentChat?.title ?? 'Untitled Document');

  const isClient = useIsClient();
  const isDesktopSmall = useIsDesktopSmall();
  const openDialog = useDialogStore((state) => state.openDialog);

  const pendingMutations = useMutationState({
    filters: {
      mutationKey: [DocsRevisionMutationKeys.UPDATE_DOCS_REVISION],
      status: 'pending',
    },
  });

  const isUpdatingRevision = useMemo(
    () => pendingMutations.length > 0,
    [pendingMutations]
  );

  const openDocExportModal = useCallback(
    () => openDialog(DialogName.DOC_EXPORT_MODAL),
    [openDialog]
  );

  const handleKeyDown = async (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      e.stopPropagation();
      setIsUpdatingTitle(false);

      const isPinned = currentChat?.pinned ?? false;

      if (isPinned) {
        const pinnedChats = localStorage.getItem(
          LOCAL_STORAGE_KEYS.PINNED_CHATS
        );
        const parsedChats = JSON.parse(pinnedChats ?? '[]');
        const updatedChats = parsedChats.map((chat: PinnedChats) => {
          if (chat.chatId === chatId) {
            return { chatId, title };
          }
          return chat;
        });
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.PINNED_CHATS,
          JSON.stringify(updatedChats)
        );
      }

      await renameChatTitle({ chatId, title });

      syncUnifiedChatHistory();
    }
  };

  const handleDoubleClick = useCallback(() => {
    setIsUpdatingTitle(true);
  }, []);

  const iconToShow = useMemo(() => {
    if (isUpdatingRevision) {
      return (
        <CloudSuccessIcon className="size-[18px] shrink-0 stroke-[1.5px] text-primary" />
      );
    }
    return null;
  }, [isUpdatingRevision]);

  useEffect(() => {
    if (isUpdatingTitle) {
      inputRef.current?.focus();
    }
  }, [isUpdatingTitle]);

  useEffect(() => {
    if (!currentChat?.title) return;
    setTitle(currentChat.title);
  }, [currentChat?.title]);

  useOnClickOutside(inputRef as RefObject<HTMLInputElement>, () => {
    setTitle(currentChat?.title ?? 'Untitled Document');
    setIsUpdatingTitle(false);
  });

  return {
    handleDoubleClick,
    isUpdatingTitle,
    title,
    setTitle,
    isClient,
    isDesktopSmall,
    openDialog: openDocExportModal,
    handleKeyDown,
    iconToShow,
    inputRef,
    setIsUpdatingTitle,
  };
};
