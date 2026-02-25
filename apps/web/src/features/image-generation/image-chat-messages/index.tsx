import type { RefObject } from 'react';
import type { ImageGenMessage } from '@/types/image-generation';

import { MESSAGE_ROLES } from '@repo/constants/common';
import { ChatStreamLoader } from '@/components/chat-stream-loader';
import { useImageGenContext } from '@/contexts/image-generation/image-gen-context';

import { ImageGenPromptIntent } from '@/types/image-generation';
import { ImageGenLimitMessage } from '../image-gen-limit-message';
import { ImageGenUserMessage } from '../image-gen-user-message';
import { ImageGenerationMessage } from '../image-generation-message';
import { ImageGenSystemMessage } from '../image-system-message';

interface ImageChatMessageProps {
  messages: ImageGenMessage[];
}

export const ImageChatMessages = ({
  ref,
  messages,
}: ImageChatMessageProps & {
  ref?: RefObject<HTMLDivElement | null>;
}) => {
  const { isChatHistory, loading } = useImageGenContext();

  return (
    <div
      ref={ref}
      className="mb-12 flex w-full flex-col items-center gap-9 desktop-sm:gap-12"
    >
      {messages.map((m, idx) =>
        m.role === 'user' ? (
          <ImageGenUserMessage
            key={m.id}
            content={m.content}
            id={m.id}
            input_images={m.input_images}
          />
        ) : (
          <div key={m.id} className="flex w-full flex-col gap-3">
            <ImageGenSystemMessage content={m.content} id={m.id} />
            {messages[idx - 1].role !== MESSAGE_ROLES.ASSISTANT &&
              m.intent !== ImageGenPromptIntent.CLARIFY && (
                <ImageGenerationMessage
                  messageId={m.id}
                  userMessageId={messages[idx - 1].id}
                />
              )}
          </div>
        )
      )}
      {messages[messages.length - 1].role === MESSAGE_ROLES.USER &&
        loading &&
        !isChatHistory && <ChatStreamLoader className="self-start" />}
      <ImageGenLimitMessage />
    </div>
  );
};

ImageChatMessages.displayName = 'ImageChatMessages';
