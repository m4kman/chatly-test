import type { RefObject } from 'react';

import { ChatMessagesList } from '@/components/chat-messages-list';
import { ScrollToBottomButton } from '@/components/scroll-to-bottom-button';

import { useChatView } from './use-chat-view';

export const ChatView = () => {
  const {
    scrollRef,
    contentRef,
    isAtBottom,
    scrollToBottom,
    stopScroll,
    escapedFromLock,
    error,
    messages,
    regenerateMessage,
    isChatHistory,
  } = useChatView();

  return (
    <div
      className="scrollbar-minimal chat-area-padding mb-2 flex size-full flex-col items-center overflow-x-hidden overflow-y-scroll"
      ref={scrollRef}
    >
      <ChatMessagesList
        messages={messages}
        isChatHistory={isChatHistory}
        ref={contentRef as RefObject<HTMLDivElement | null>}
        stopScroll={stopScroll}
        escapedFromLock={escapedFromLock}
        regenerateMessage={regenerateMessage}
        error={error}
      />
      {!isAtBottom && <ScrollToBottomButton scrollToBottom={scrollToBottom} />}
    </div>
  );
};
