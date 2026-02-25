import type { ToolCalls } from '@repo/types/remote-config';

import type {
  CompletionsStreamedEventDoc,
  GetCurrentDocsChatFromHistoryReturnType,
  StreamDoc,
} from './docs-history.types';
import type { ChatMessageSyncContent } from '@/services/chat/chat-service.types';
import type { HistoryMessage } from '@/services/docs-services/docs-services.types';
import type { Message, SystemMessageContent } from '@/types/ai-docs';

import type { Content } from '@/types/chat';
import type { Chat } from '@/types/chat-history';
import dayjs from 'dayjs';
import { parseChatCompletionResponse } from '@/hooks/use-docs-agent/use-doc-agent.utils';
import { SystemMessageTypeEnum } from '@/types/ai-docs';

const parseSystemMessage = ({
  message,
  messageIndex,
  sortedMessages,
  parsedMessages,
  setContent,
  tools,
}: {
  message: HistoryMessage;
  messageIndex: number;
  sortedMessages: HistoryMessage[];
  parsedMessages: Message[];
  setContent: (content: string) => void;
  tools: ToolCalls;
}) => {
  if (
    message.parent_id !== sortedMessages[messageIndex + 1]?.id &&
    sortedMessages[messageIndex + 1]?.role !== 'assistant'
  ) {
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
        structure: [],
        plan: [],
        docsRag: [],
        docsScrapper: [],
      },
      [SystemMessageTypeEnum.EMAIL_BLOCK]: '',
      [SystemMessageTypeEnum.HAND_OFF]: '',
    };
    const parsedContent: CompletionsStreamedEventDoc = JSON.parse(
      message.content
    );

    parsedContent.streams.forEach((response: StreamDoc) => {
      parseChatCompletionResponse({
        response: {
          id: response.id,
          cid: response.cid,
          type: response.type,
          content: response.content,
          tool: response.tool,
          finish_reason: response.finish_reason,
        },
        content,
        setContent,
        tools,
      });
    });

    if (
      'hand_off' in parsedContent &&
      typeof parsedContent.hand_off === 'string' &&
      !content[SystemMessageTypeEnum.HAND_OFF]
    ) {
      content[SystemMessageTypeEnum.HAND_OFF] = parsedContent.hand_off;
    }

    parsedMessages.push({
      id: message.id,
      content,
      role: 'assistant',
    });
  }
};

const parseUserMessage = ({
  message,
  parsedMessages,
}: {
  message: HistoryMessage;
  parsedMessages: Message[];
}) => {
  try {
    const parsedContent = JSON.parse(message.content);

    const content: Content[] = parsedContent.content.map(
      (item: ChatMessageSyncContent) => {
        switch (item.type) {
          case 'image_url':
            return {
              id: message.id,
              name: 'Image',
              mimetype: 'image/*',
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
      }
    );

    parsedMessages.push({
      id: message.id,
      role: 'user',
      content,
      selection_info: parsedContent.selection_info,
    });
  } catch {
    // If JSON parsing fails, treat it as a simple text message
    parsedMessages.push({
      id: message.id,
      role: 'user',
      content: [
        {
          type: 'text',
          text: message.content,
        },
      ],
      selection_info: {
        text: message.selection_info?.text ?? '',
        element_html: message.selection_info?.element_html ?? '',
      },
    });
  }
};

export const parseDocsHistoryMessages = (
  messages: HistoryMessage[],
  setContent: (content: string) => void,
  tools: ToolCalls
): Message[] => {
  const sortedMessages = [...messages].sort(
    (a, b) => dayjs(a.created_at).valueOf() - dayjs(b.created_at).valueOf()
  );

  const parsedMessages: Message[] = [];

  sortedMessages.forEach((message, index) => {
    if (message.role === 'assistant') {
      parseSystemMessage({
        message,
        messageIndex: index,
        parsedMessages,
        sortedMessages,
        setContent,
        tools,
      });
    } else {
      parseUserMessage({
        message,
        parsedMessages,
      });
    }
  });
  return parsedMessages;
};

export const getCurrentChatFromHistory = ({
  chatId,
  chatHistory,
}: {
  chatId: string;
  chatHistory: Chat[];
}): GetCurrentDocsChatFromHistoryReturnType => {
  const chat = chatHistory.find((chatItem) => chatItem.chat_id === chatId);

  if (!chat) {
    return undefined;
  }

  return { time: '', chat };
};
