import type { UseChatMessagesListParams } from './chat-messages-list.types';
import { getCurrentFeature } from '@repo/utils/url';

import { usePathname } from 'next/navigation';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useChatLimit } from '@/hooks/chats/use-chat-limit';

import { useFirstImageMessage } from '@/hooks/chats/use-first-image-message';
import { useLastMessageProps } from './use-last-message-props';

export const useChatMessagesList = ({
  stopScroll,
  escapedFromLock,
  error,
}: UseChatMessagesListParams) => {
  // Get props that ONLY the last message needs
  // This includes scroll state + chat context values that change frequently
  // By only passing these to the last message, non-last messages won't re-render
  const lastMessageProps = useLastMessageProps(stopScroll, escapedFromLock);

  const { isFirstImageMessage } = useFirstImageMessage();

  const { currentModelInfo } = useChatConfigContext();

  const pathname = usePathname();
  const currentFeature = getCurrentFeature(pathname);

  const { showChatLimitMessage } = useChatLimit({
    error,
    loading: lastMessageProps.loading,
  });

  return {
    lastMessageProps,
    isFirstImageMessage,
    currentFeature,
    currentModelInfo,
    showChatLimitMessage,
  };
};
