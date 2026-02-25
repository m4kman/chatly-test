import type { MessagesMeta } from '@/hooks/use-image-gen/use-image-gen.types';

import type {
  ImageGenMessage,
  ImageGenMessageItem,
} from '@/types/image-generation';
import dayjs from 'dayjs';
import { ImageGenPromptIntent } from '@/types/image-generation';

/**
 * Parses image gen messages and returns a sorted array of messages
 * @param {ImageGenMessageItem[]} messages - The messages to parse
 * @param {MessagesMeta} messagesMeta - The messages meta
 * @returns {ImageGenMessage[]} - The sorted array of messages
 */
export const parseImageGenMessages = (
  messages: ImageGenMessageItem[],
  messagesMeta: MessagesMeta
) => {
  const sortedMessages = [...messages].sort(
    (a, b) => dayjs(a.created_at).valueOf() - dayjs(b.created_at).valueOf()
  );
  const parsedMessages: ImageGenMessage[] = [];
  sortedMessages.forEach((message) => {
    if (message.role === 'user') {
      parsedMessages.push({
        id: message.id,
        content: message.content,
        role: 'user',
        input_images: message.attachments,
      });
      if (message.metadata) {
        Object.entries(message.metadata).forEach(([key, value]) => {
          messagesMeta[key] = {
            image: value.image,
          };
        });
      }
    } else {
      parsedMessages.push({
        id: message.id,
        content: message.content,
        role: 'assistant',
        intent:
          message.attachments.length > 0
            ? ImageGenPromptIntent.CREATE
            : ImageGenPromptIntent.CLARIFY,
      });
    }
  });
  return parsedMessages;
};
