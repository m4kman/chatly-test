import { useEffect } from 'react';

import { useChatContext } from '@/contexts/chat-context';
import { useStickToBottomWithScrollLock } from '@/hooks/stick-to-bottom';

export const useChatView = () => {
  const { messages, error, regenerateMessage, isChatHistory } =
    useChatContext();
  const { scrollToBottom, ...stickToBottomUtils } =
    useStickToBottomWithScrollLock();

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, scrollToBottom]);

  return {
    scrollToBottom,
    error,
    regenerateMessage,
    messages,
    isChatHistory,
    ...stickToBottomUtils,
  };
};
