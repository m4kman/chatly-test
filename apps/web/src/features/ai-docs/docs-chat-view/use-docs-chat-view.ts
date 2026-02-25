import { useMemo } from 'react';

import { useSidebar } from '@/components/sidebar';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { useStickToBottomWithScrollLock } from '@/hooks/stick-to-bottom';
import { getCurrentChatFromHistory } from '@/utils/docs-history';

export const useDocsChatView = () => {
  const {
    id,
    messages,
    error,
    regenerateMessage,
    currentRevision,
    isChatHistory,
    docRevisions,
  } = useDocsChatContext();
  const {
    scrollRef,
    contentRef,
    stopScroll,
    escapedFromLock,
    scrollToBottom,
    isAtBottom,
  } = useStickToBottomWithScrollLock();
  const { isSidebarOpen } = useSidebar();
  const { chatHistory } = useChatHistoryContext();
  const { shouldOpenEditor } = useDocsEditorContext();

  const revisionImageUrl = useMemo(() => {
    const chat = getCurrentChatFromHistory({
      chatHistory,
      chatId: id,
    });
    return chat?.chat.thumbnail ?? '';
  }, [chatHistory, id]);

  const shouldShowClearChat = useMemo(
    () => docRevisions.length > 0,
    [docRevisions]
  );

  return {
    isSidebarOpen,
    messages,
    error,
    regenerateMessage,
    currentRevision,
    isChatHistory,
    scrollRef,
    contentRef,
    stopScroll,
    escapedFromLock,
    revisionImageUrl,
    shouldOpenEditor,
    scrollToBottom,
    shouldShowClearChat,
    isAtBottom,
  };
};
