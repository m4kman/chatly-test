import type { RefObject } from 'react';

import type {
  ChatMessagesListProps,
  UserMessage as UserMessageType,
} from './chat-messages-list.types';
import type { UserMessage as UserMessageChat } from '@/types/chat';
import { SourcesBottomSheet } from '@/features/chat/sources-bottom-sheet';

import { SourcesDialog } from '@/features/chat/sources-dialog';
import { checkIfUserMessageContainsFiles } from '@/utils/chat';
import { ChatError } from './chat-error';
import { ChatLimitMessage } from './chat-limit-message';
import { SystemMessage } from './system-message';
import { useChatMessagesList } from './use-chat-messages-list';
import { UserMessage } from './user-message';

export const ChatMessagesList = ({
  ref,
  messages,
  isChatHistory,
  stopScroll,
  escapedFromLock,
  regenerateMessage,
  error,
  isLandingPage,
}: ChatMessagesListProps & {
  ref?: RefObject<HTMLDivElement | null>;
}) => {
  const {
    lastMessageProps,
    isFirstImageMessage,
    currentFeature,
    currentModelInfo,
    showChatLimitMessage,
  } = useChatMessagesList({
    stopScroll,
    escapedFromLock,
    error,
  });

  return (
    <div
      className="mt-16 mb-12 flex w-full max-w-[768px] flex-col items-center gap-10"
      ref={ref}
    >
      {messages.map((message, index) => {
        const isLast = index === messages.length - 1;
        const isFirstSystemMessage = index === 1;

        return (
          <div key={message.id} className="w-full">
            {message.role === 'user' ? (
              <UserMessage
                id={message.id}
                content={message.content}
                selectionInfo={message.selection_info}
              />
            ) : (
              <SystemMessage
                error={error}
                id={message.id}
                model={
                  'model' in message ? message.model : currentModelInfo.model
                }
                message={message}
                isLast={isLast}
                isChatHistory={isChatHistory}
                parentId={messages[index - 1]?.id}
                userMessage={{
                  ...(messages[index - 1] as UserMessageType),
                  model:
                    'model' in messages[index - 1]
                      ? (messages[index - 1] as UserMessageChat).model
                      : currentModelInfo.model,
                }}
                userMessageContainsFiles={checkIfUserMessageContainsFiles(
                  messages[index - 1]
                )}
                feature={currentFeature}
                regenerateMessage={regenerateMessage}
                isFirst={isFirstSystemMessage}
                isFirstImageMessage={isFirstImageMessage(message)}
                showChatLimitMessage={showChatLimitMessage}
                // CRITICAL: Only pass to last message!
                // This contains scroll state (escapedFromLock) and loading state
                // that change frequently - passing to all would cause all to re-render
                lastMessageProps={isLast ? lastMessageProps : undefined}
                isLandingPage={isLandingPage}
              />
            )}
          </div>
        );
      })}

      <ChatLimitMessage showChatLimitMessage={showChatLimitMessage} />
      <ChatError
        error={error}
        lastMessage={messages[messages.length - 1]}
        regenerateMessage={regenerateMessage}
      />

      <SourcesDialog />
      <SourcesBottomSheet />
    </div>
  );
};

ChatMessagesList.displayName = 'ChatMessagesList';
