import type {
  GetCurrentChatFromHistoryReturnType,
  ParseChatHistoryResponseParams,
  ParseHistoryResponseParams,
} from './chat-history.types';

import type { CompletionsStreamedEvent } from '@/hooks/use-chat/streams/streams.types';
import type { ChatMessageSyncContent } from '@/services/chat/chat-service.types';
import type { Content, SystemMessageContent, UIMessage } from '@/types/chat';

import type { Chat } from '@/types/chat-history';

import { parseJSON } from '@repo/utils/parser';
import dayjs from 'dayjs';
import { parseChatCompletionResponse } from '@/hooks/use-chat/use-chat.utils';
import { SystemMessageTypeEnum } from '@/types/chat';

const parseSystemMessage = ({
  message,
  messageIndex,
  sortedMessages,
  parsedMessages,
  setSourcesMap,
  tools,
}: ParseHistoryResponseParams) => {
  if (sortedMessages[messageIndex + 1]?.role !== 'assistant') {
    const content: SystemMessageContent = {
      [SystemMessageTypeEnum.REASONING]: '',
      [SystemMessageTypeEnum.TOKEN]: '',
      [SystemMessageTypeEnum.CITATION]: [],
      [SystemMessageTypeEnum.CITATION_VIDEO]: [],
      [SystemMessageTypeEnum.TOOL_CALL]: {},
      [SystemMessageTypeEnum.TOOL_RESULT]: {
        web_results: [],
        image_results: [],
        video_results: [],
        related_searches: [],
      },
      [SystemMessageTypeEnum.EMAIL_BLOCK]: '',
      [SystemMessageTypeEnum.HAND_OFF]: '',
    };
    const parsedContent = parseJSON<CompletionsStreamedEvent[]>(
      // eslint-disable-next-line no-control-regex
      JSON.parse(message.content.replace(/[\u0000-\u001F]/g, ' ')),
      message.content
    );

    if (!Array.isArray(parsedContent)) return;

    parsedContent.forEach((response) => {
      parseChatCompletionResponse({ response, content, setSourcesMap, tools });
    });

    parsedMessages.push({
      id: message.id,
      model: message.model,
      role: 'assistant',
      content,
    });
  }
};

const parseUserMessage = ({
  message,
  parsedMessages,
}: Omit<
  ParseHistoryResponseParams,
  'messageIndex' | 'sortedMessages' | 'setSourcesMap' | 'tools'
>) => {
  try {
    const parsedContent = parseJSON<ChatMessageSyncContent[]>(
      // eslint-disable-next-line no-control-regex
      JSON.parse(message.content.replace(/[\u0000-\u001F]/g, ' ')),
      message.content
    );

    const content: Content[] = parsedContent.map((item) => {
      switch (item.type) {
        case 'image_url':
          return {
            id: message.id,
            name: 'Image',
            mimetype: item.mimetype ?? 'image/png',
            type: 'image_url',
            file_url: {
              url: item.file_url.url,
              meta_data: {
                name: item.file_url.meta_data?.name ?? 'Image',
              },
            },
          };

        case 'file':
          return {
            id: message.id,
            name: 'Document',
            mimetype: item.mimetype ?? 'application/unknown',
            type: 'file',
            file_url: {
              url: item.file_url.url,
              meta_data: {
                name: item.file_url.meta_data?.name ?? 'Document',
              },
            },
          };

        case 'text':
        default:
          return {
            type: 'text',
            text: item.text,
          };
      }
    });

    parsedMessages.push({
      id: message.id,
      model: message.model,
      role: 'user',
      content,
    });
  } catch {
    // If JSON parsing fails, treat it as a simple text message
    parsedMessages.push({
      id: message.id,
      model: message.model,
      role: 'user',
      content: [
        {
          type: 'text',
          text: message.content,
        },
      ],
    });
  }
};

/**
 * Parses chat messages from API response format to the required Message format
 * @param {ChatMessageSyncResponse[]} messages - Array of messages from API
 * @returns {UIMessage[]} - Array of parsed messages
 */
export const parseChatHistoryResponse = ({
  messages,
  setSourcesMap,
  tools,
}: ParseChatHistoryResponseParams): UIMessage[] => {
  const sortedMessages = [...messages].sort(
    (a, b) => dayjs(a.created_at).valueOf() - dayjs(b.created_at).valueOf()
  );

  const parsedMessages: UIMessage[] = [];

  sortedMessages.forEach((message, index) => {
    if (message.role === 'assistant') {
      parseSystemMessage({
        message,
        messageIndex: index,
        sortedMessages,
        parsedMessages,
        setSourcesMap,
        tools,
      });
      return;
    }

    parseUserMessage({ message, parsedMessages });
  });

  return parsedMessages;
};

/**
 * Searches for a specific chat by its ID within chat history.
 *
 * @param {object} params - The parameters object.
 * @param {string} params.chatId - The ID of the chat to find.
 * @param {Chat[]} params.chatHistory - The chat history to search through.
 *
 * @returns {GetCurrentChatFromHistoryReturnType} An object containing the found chat and its time group key,
 * or undefined if no matching chat is found.
 */

export const getCurrentChatFromHistory = ({
  chatId,
  chatHistory,
}: {
  chatId: string;
  chatHistory: Chat[];
}): GetCurrentChatFromHistoryReturnType => {
  const chat = chatHistory.find((chatItem) => chatItem.chat_id === chatId);
  if (chat) {
    return { time: chat.created_at, chat };
  }

  return undefined;
};
