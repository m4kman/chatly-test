import type {
  AppendMessagesParams,
  ChatSourcesMap,
  GenerateSystemResponseParams,
  RegenerateMessageParams,
  RegenerateSystemOrUserMessageParams,
  SendMessageParams,
  UseChatParams,
  UseChatReturn,
} from '@/hooks/use-chat/use-chat.types';
import type { SystemMessage, UIMessage, UserMessage } from '@/types/chat';

import { generateId } from '@repo/utils/generate-id';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo, useRef, useState } from 'react';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { generateStream, parseResponse } from '@/hooks/use-chat/use-chat.utils';
import { getChatSummary } from '@/services/chat';

import { SystemMessageTypeEnum } from '@/types/chat';
import { useUpdateMemory } from '../chats';
import { useInvalidateFreeUserQuota } from '../use-invalidate-free-user-quota';
import { UserQueryKeys } from '../user/user.types';

/**
 * Custom hook to manage chat messages
 * @param {UseChatParams} - Chat parameters
 * @returns {UseChatReturn} - Chat messages and methods to send messages
 */
export const useChat = ({
  id: externalId,
  temperature,
  contextWindow: contextWindowArg = 9,
  getHeaders,
  url,
  focusMode,
  ltmCount,
  tools,
  memoriesCount,
  isMemoryEnabled = false,
}: UseChatParams): UseChatReturn => {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState<
    SystemMessage | undefined
  >();
  const [sourcesMap, setSourcesMap] = useState<ChatSourcesMap>({});
  const [currentContentType, setCurrentContentType] =
    useState<SystemMessageTypeEnum>(SystemMessageTypeEnum.TOKEN);
  const [isReasoning, setIsReasoning] = useState(false);
  const [isWebSearch, setIsWebSearch] = useState(false);
  const [hasToolCallAfterToken, setHasToolCallAfterToken] = useState(false);
  const [currentToolName, setCurrentToolName] = useState<string | null>(null);
  const [id, setId] = useState<string>(externalId);
  const [error, setError] = useState<string | null>(null);
  const [chatSummary, setChatSummary] = useState<string>('');
  const messagesAfterSummary = useRef(0);
  const messagesAfterMemory = useRef(0);
  const queryClient = useQueryClient();
  const { invalidateFreeUserQuota } = useInvalidateFreeUserQuota();
  const { mutate: updateMemory } = useUpdateMemory();
  //! The context window should be an odd number so that the messages are always in user - assistant pairs and the user message is always the last message
  const contextWindow = useMemo(
    () =>
      contextWindowArg % 2 === 0 ? contextWindowArg + 1 : contextWindowArg,
    [contextWindowArg]
  );

  const { isLandingPageChat } = useChatConfigContext();

  // Abort controller reference to cancel the fetch request
  const abortControllerRef = useRef<AbortController>(new AbortController());

  // update or append a message to the messages array
  const appendMessages = useCallback(
    ({ newMessages, replace = false }: AppendMessagesParams) => {
      setMessages((prev) =>
        replace ? newMessages : [...prev, ...newMessages]
      );
    },
    []
  );

  if (externalId !== id) {
    appendMessages({
      newMessages: [],
      replace: true,
    });
    abortControllerRef.current.abort();
    setLoading(false);
    setCurrentMessage(undefined);
    setId(externalId);
    setError(null);
    setIsReasoning(false);
    setHasToolCallAfterToken(false);
    setCurrentToolName(null);
    setChatSummary('');
    messagesAfterSummary.current = 0;
    messagesAfterMemory.current = 0;
  }

  const generateSystemResponse = useCallback(
    async ({
      updatedMessages,
      model,
      modelTemperature,
      summary,
      personality,
    }: GenerateSystemResponseParams) => {
      setLoading(true);
      setError(null);
      setHasToolCallAfterToken(false);
      setCurrentToolName(null);

      // Cancel the previous fetch request
      abortControllerRef.current.abort();

      // Create a new abort controller
      abortControllerRef.current = new AbortController();

      const emptySystemMessage: SystemMessage = {
        id: '',
        content: {
          reasoning: '',
          token: '',
          citation: [],
          citation_video: [],
          tool_call: {},
          email_block: '',
          hand_off: '',
          tool_result: {
            web_results: [],
            image_results: [],
            video_results: [],
            related_searches: [],
          },
        },
        role: 'assistant',
        model,
      };

      setCurrentMessage(emptySystemMessage);

      try {
        const reader = await generateStream({
          id,
          messages: updatedMessages,
          temperature: modelTemperature,
          controller: abortControllerRef.current,
          getHeaders,
          url,
          focusMode,
          isWebSearch,
          summary,
          personality,
        });

        const response = await parseResponse({
          reader,
          currentMessage: emptySystemMessage,
          setCurrentMessage,
          setCurrentContentType,
          setSourcesMap,
          setHasToolCallAfterToken,
          setCurrentToolName,
          controller: abortControllerRef.current,
          tools,
        });

        if (!response.content) {
          throw new Error('Message response is empty');
        }

        appendMessages({
          newMessages: [response],
          replace: false,
        });
      } catch (e) {
        if (e instanceof Error && e.name === 'AbortError') {
          return;
        }

        setError(
          e instanceof Error
            ? e.message
            : 'An error occurred while sending the message'
        );
      } finally {
        setCurrentMessage(undefined);
        setLoading(false);
        setHasToolCallAfterToken(false);
        setCurrentToolName(null);
      }
    },
    [id, url, appendMessages, getHeaders, focusMode, isWebSearch, tools]
  );

  const generateChatSummary = useCallback(
    async (allMessages: UIMessage[]) => {
      if (!ltmCount) return;

      if (ltmCount * 2 <= messagesAfterSummary.current) {
        const { summary } = await getChatSummary({
          chatId: id,
          messages: allMessages.slice(-(ltmCount * 2)),
          ltmSummary: chatSummary,
        });
        setChatSummary(summary);
        messagesAfterSummary.current = 0;
      }
    },
    [chatSummary, id, ltmCount]
  );

  const generateChatMemory = useCallback(
    async (allMessages: UIMessage[]) => {
      if (!memoriesCount || !isMemoryEnabled) return;

      if (memoriesCount * 2 <= messagesAfterMemory.current) {
        updateMemory({
          chatId: id,
          messages: allMessages.slice(-(memoriesCount * 2)),
        });
        messagesAfterMemory.current = 0;
      }
    },
    [id, memoriesCount, isMemoryEnabled, updateMemory]
  );

  // Send a user message to the chat
  const sendMessage = useCallback(
    async ({ message, model, personality }: SendMessageParams) => {
      const updatedMessages: UIMessage[] = [
        ...messages,
        {
          ...message,
        },
      ];

      appendMessages({
        newMessages: updatedMessages,
        replace: true,
      });

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        model,
        modelTemperature: temperature,
        summary: chatSummary,
        personality,
      });
      if (!isLandingPageChat) {
        messagesAfterSummary.current += 2;
        messagesAfterMemory.current += 2;
        await Promise.all([
          generateChatSummary(updatedMessages),
          generateChatMemory(updatedMessages),
          queryClient.invalidateQueries({
            queryKey: [UserQueryKeys.GET_CREDITS],
          }),
          invalidateFreeUserQuota(),
        ]);
      }
    },
    [
      queryClient,
      chatSummary,
      appendMessages,
      contextWindow,
      generateSystemResponse,
      messages,
      temperature,
      isLandingPageChat,
      generateChatSummary,
      generateChatMemory,
      invalidateFreeUserQuota,
    ]
  );

  // Stop generating the current message
  const stopMessage = useCallback(() => {
    abortControllerRef.current.abort();
    setLoading(false);

    if (
      currentMessage &&
      currentMessage.id &&
      currentMessage.content[SystemMessageTypeEnum.TOKEN]
    ) {
      appendMessages({
        newMessages: [currentMessage],
        replace: false,
      });
    } else {
      appendMessages({ newMessages: [], replace: false });
    }

    setCurrentMessage(undefined);
  }, [currentMessage, appendMessages]);

  // regenerate a system message
  const regenerateSystemMessage = useCallback(
    async ({
      index,
      model,
      modelTemperature,
    }: RegenerateSystemOrUserMessageParams) => {
      const lastUserMessage = messages.at(index - 1);

      if (!lastUserMessage || lastUserMessage.role !== 'user') {
        return;
      }

      const userMessage: UserMessage = {
        id: generateId(),
        content: lastUserMessage.content,
        role: 'user',
        model,
      };

      const updatedMessages: UIMessage[] = [
        ...messages.slice(0, index - 1),
        userMessage,
      ];

      appendMessages({
        newMessages: updatedMessages,
        replace: true,
      });

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        model,
        modelTemperature,
        summary: chatSummary,
      });
    },
    [
      appendMessages,
      contextWindow,
      generateSystemResponse,
      messages,
      chatSummary,
    ]
  );

  // regenerate a user message
  const regenerateUserMessage = useCallback(
    async ({
      index,
      model,
      modelTemperature,
    }: RegenerateSystemOrUserMessageParams) => {
      const updatedMessages: UIMessage[] = messages.slice(0, index + 1);

      // update the model of the last message according to the new model
      updatedMessages[updatedMessages.length - 1].model = model;

      appendMessages({
        newMessages: updatedMessages,
        replace: true,
      });

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        model,
        modelTemperature,
        summary: chatSummary,
      });
    },
    [
      appendMessages,
      contextWindow,
      generateSystemResponse,
      messages,
      chatSummary,
    ]
  );

  // regenerate a message with id
  const regenerateMessage = useCallback(
    async ({ messageId, model, modelTemperature }: RegenerateMessageParams) => {
      if (loading) {
        return;
      }

      const messageObject = messages.find(
        (message) => message.id === messageId
      );

      if (!messageObject) {
        return;
      }

      const index = messages.findIndex((message) => message.id === messageId);

      if (messageObject.role === 'assistant') {
        await regenerateSystemMessage({ index, model, modelTemperature });
      } else if (messageObject.role === 'user') {
        await regenerateUserMessage({ index, model, modelTemperature });
      }
    },
    [loading, messages, regenerateSystemMessage, regenerateUserMessage]
  );

  return {
    // append the current message to the messages array if it exists
    messages: currentMessage ? [...messages, currentMessage] : [...messages],
    loading,
    currentContentType,
    currentToolName,
    stopMessage,
    sendMessage,
    error,
    regenerateMessage,
    appendMessages,
    isReasoning,
    isWebSearch,
    setIsWebSearch,
    hasToolCallAfterToken,
    sourcesMap,
    setSourcesMap,
    setChatSummary,
  };
};
