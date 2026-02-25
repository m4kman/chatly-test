import type {
  AppendMessagesParams,
  GenerateSystemResponseParams,
  RegenerateMessageParams,
  RegenerateSystemOrUserMessageParams,
  UseDocsAgentParams,
  UseDocsAgentReturn,
} from './use-doc-agent.types';
import type { Message, SystemMessage, UserMessage } from '@/types/ai-docs';

import { generateId } from '@repo/utils/generate-id';
import { useQueryClient } from '@tanstack/react-query';

import { useCallback, useMemo, useRef, useState } from 'react';

import { SystemMessageTypeEnum } from '@/types/chat';
import { useInvalidateFreeUserQuota } from '../use-invalidate-free-user-quota';
import { UserQueryKeys } from '../user/user.types';
import { generateStream, parseResponse } from './use-doc-agent.utils';

/**
 * Custom hook to manage chat messages
 * @param {UseDocsAgentParams} - Chat parameters
 * @returns {UseDocsAgentReturn} - Chat messages and methods to send messages
 */
export const useDocsAgent = ({
  id: externalId,
  systemMessage,
  initialMessages = [],
  contextWindow: contextWindowArg = 9,
  setContent,
  tools,
}: UseDocsAgentParams): UseDocsAgentReturn => {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMessage, setCurrentMessage] = useState<
    SystemMessage | undefined
  >();
  const [currentContentType, setCurrentContentType] =
    useState<SystemMessageTypeEnum>(SystemMessageTypeEnum.TOKEN);
  const [hasToolCallAfterToken, setHasToolCallAfterToken] = useState(false);
  const [currentToolName, setCurrentToolName] = useState<string | null>(null);
  const [id, setId] = useState<string>(externalId);
  const [error, setError] = useState<string | null>(null);
  const [isEphemeral, setIsEphemeral] = useState(false);
  const queryClient = useQueryClient();
  const { invalidateFreeUserQuota } = useInvalidateFreeUserQuota();
  //! The context window should be an odd number so that the messages are always in user - assistant pairs and the user message is always the last message
  const contextWindow = useMemo(
    () =>
      contextWindowArg % 2 === 0 ? contextWindowArg + 1 : contextWindowArg,
    [contextWindowArg]
  );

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
      newMessages: initialMessages,
      replace: true,
    });
    abortControllerRef.current.abort();
    setLoading(false);
    setCurrentMessage(undefined);
    setId(externalId);
    setError(null);
    setHasToolCallAfterToken(false);
    setCurrentToolName(null);
    setIsEphemeral(false);
  }

  const generateSystemResponse = useCallback(
    async ({
      updatedMessages,
      htmlDocument,
      isChatMode,
      ephemeral = false,
    }: GenerateSystemResponseParams) => {
      setLoading(true);
      setError(null);
      setHasToolCallAfterToken(false);
      setCurrentToolName(null);
      setIsEphemeral(ephemeral);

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
            structure: [],
            plan: [],
            docsScrapper: [],
            docsRag: [],
          },
        },
        role: 'assistant',
      };

      if (!ephemeral) {
        setCurrentMessage(emptySystemMessage);
      }

      try {
        const reader = await generateStream({
          id,
          messages: updatedMessages,
          systemMessage,
          controller: abortControllerRef.current,
          htmlDocument,
          tools,
          isChatMode,
          ephemeral,
        });

        const response = await parseResponse({
          setContent,
          reader,
          currentMessage: emptySystemMessage,
          setCurrentContentType,
          setCurrentMessage,
          setHasToolCallAfterToken,
          setCurrentToolName,
          controller: abortControllerRef.current,
          tools,
        });

        if (!response.content) {
          throw new Error('Message response is empty');
        }

        if (!ephemeral) {
          appendMessages({
            newMessages: [response],
            replace: false,
          });
        }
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
        setIsEphemeral(false);
      }
    },
    [
      id,
      systemMessage,
      appendMessages,
      setCurrentContentType,
      setContent,
      tools,
    ]
  );

  // Send a user message to the chat
  const sendMessage = useCallback(
    async (
      message: UserMessage,
      htmlDocument: string,
      isChatMode: boolean,
      ephemeral: boolean
    ) => {
      const updatedMessages: Message[] = [
        ...messages,
        {
          ...message,
        },
      ];

      if (!ephemeral) {
        appendMessages({
          newMessages: updatedMessages,
          replace: true,
        });
      }

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        htmlDocument,
        isChatMode,
        ephemeral,
      });

      queryClient.invalidateQueries({
        queryKey: [UserQueryKeys.GET_CREDITS],
      });
      invalidateFreeUserQuota();
    },
    [
      appendMessages,
      contextWindow,
      generateSystemResponse,
      messages,
      queryClient,
      invalidateFreeUserQuota,
    ]
  );

  // Stop generating the current message
  const stopMessage = useCallback(() => {
    abortControllerRef.current.abort();
    setLoading(false);

    if (currentMessage && currentMessage.content) {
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
      htmlDocument,
      isChatMode,
    }: RegenerateSystemOrUserMessageParams) => {
      const lastUserMessage = messages.at(index - 1);

      if (!lastUserMessage || lastUserMessage.role !== 'user') {
        return;
      }

      const userMessage: UserMessage = {
        id: generateId(),
        content: lastUserMessage.content,
        role: 'user',
      };

      const updatedMessages: Message[] = [
        ...messages.slice(0, index - 1),
        userMessage,
      ];

      appendMessages({
        newMessages: updatedMessages,
        replace: true,
      });

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        htmlDocument,
        isChatMode,
      });
    },
    [appendMessages, contextWindow, generateSystemResponse, messages]
  );

  // regenerate a user message
  const regenerateUserMessage = useCallback(
    async ({
      index,
      htmlDocument,
      isChatMode,
    }: RegenerateSystemOrUserMessageParams) => {
      const updatedMessages: Message[] = messages.slice(0, index + 1);

      // update the model of the last message according to the new model

      appendMessages({
        newMessages: updatedMessages,
        replace: true,
      });

      await generateSystemResponse({
        updatedMessages: updatedMessages.slice(-contextWindow),
        htmlDocument,
        isChatMode,
      });
    },
    [appendMessages, contextWindow, generateSystemResponse, messages]
  );

  // regenerate a message with id
  const regenerateMessage = useCallback(
    async ({
      messageId,
      htmlDocument,
      isChatMode,
    }: RegenerateMessageParams) => {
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
        await regenerateSystemMessage({ index, htmlDocument, isChatMode });
      } else if (messageObject.role === 'user') {
        await regenerateUserMessage({ index, htmlDocument, isChatMode });
      }
    },
    [loading, messages, regenerateSystemMessage, regenerateUserMessage]
  );

  return {
    id,
    messages:
      currentMessage && !isEphemeral
        ? [...messages, currentMessage]
        : [...messages],
    loading,
    currentContentType,
    currentToolName,
    hasToolCallAfterToken,
    stopMessage,
    sendMessage,
    error,
    regenerateMessage,
    appendMessages,
  };
};
