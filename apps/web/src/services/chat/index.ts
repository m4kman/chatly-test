import type {
  ChatBulkDeleteResponse,
  ChatDeleteResponse,
  ChatMessageSyncResponse,
  ChatTitleSyncResponse,
  GetAllChatsResponse,
  GetChatSummaryParams,
  SaveChatMemoryParams,
} from './chat-service.types';
import type { ApiFeatureKey, Memory, UIMessage } from '@/types/chat';

import { clientEnv } from '@repo/env/client';
import { getDefaultHeaders } from '@repo/utils/auth';

import { CHAT_API_URLS } from '@/constants/chat-endpoints';
import { generateRequestBody } from '@/hooks/use-chat/use-chat.utils';
import { baseAPIClient } from '@/libs/api-clients/base-client';

const CHAT_PATH = clientEnv.NEXT_PUBLIC_CHAT_API_PATH;

export const getAllChats = async ({
  feature,
  searchTerm,
}: {
  feature?: ApiFeatureKey;
  searchTerm?: string;
}) => {
  const featureParam = feature ?? 'all-chat';
  const searchTermParam = searchTerm ? `/search?q=${searchTerm}` : '';
  const { data } = await baseAPIClient.get<GetAllChatsResponse>(
    `${CHAT_PATH}/${featureParam}${searchTermParam}`,
    {},
    {
      throwOnError: true,
    }
  );

  return data;
};

/**
 * Generates and returns title for a chat ID
 * @param {string} chat.id - ID of the chat
 * @param {UIMessage[]} chat.messages - Messages of the chat ID for which the
 * title is to be created
 * @returns {Promise<ChatTitleSyncResponse>}
 */

export const saveChatTitle = async ({
  id,
  messages,
  isWebSearch = false,
}: {
  id: string;
  isWebSearch?: boolean;
  messages: UIMessage[];
}) => {
  const body = generateRequestBody({
    id,
    messages,
    isWebSearch,
  });
  const response = await baseAPIClient.post<ChatTitleSyncResponse>(
    `${CHAT_PATH}/titles`,
    {
      body,
    },
    {
      throwOnError: true,
    }
  );

  return response;
};

export const renameChatTitle = async ({
  chatId,
  title,
}: {
  chatId: string;
  title: string;
}) => {
  const formData = new FormData();
  formData.append('title', title);

  const { data } = await baseAPIClient.patch<ChatTitleSyncResponse>(
    `${CHAT_PATH}/${chatId}/titles`,
    {
      body: formData,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

/**
 * Retrieve messages against a specific Chat ID
 * @param {object} param
 * @param {string} param.chatId - ID of the chat against which messages are to be retrieved
 * @param {UIMessage[]} param.messages - Messages array to be sent, leave empty if
 * want all messages
 * @returns {Promise<Array<ChatMessageSyncResponse>>} - Array of chat messages
 */

export const getMessages = async (chatId: string, token?: string) => {
  const headers = token
    ? { Authorization: `Bearer ${token}` }
    : getDefaultHeaders();
  const response = await baseAPIClient.get<
    Record<'messages', ChatMessageSyncResponse[]>
  >(
    `${clientEnv.NEXT_PUBLIC_AGENT_API_PATH}/${chatId}/messages`,
    { headers },
    {
      throwOnError: true,
    }
  );
  return response;
};

/**
 * Deletes a specific chat ID
 * @param {string} chatId  - ID of the chat to be deleted
 * @returns {Promise<ChatDeleteResponse>} - Array of chat messages
 */

export const deleteChat = async (chatId: string) => {
  const deleteURL = `${CHAT_API_URLS.CHAT_DELETE_URL}/${chatId}`;

  const response = await baseAPIClient.delete<ChatDeleteResponse>(
    deleteURL,
    {},
    {
      throwOnError: true,
    }
  );

  return response;
};

export const bulkDeleteChats = async (chatIds: string[]) => {
  const deleteURL = `${CHAT_API_URLS.CHAT_DELETE_URL}/bulk`;

  const response = await baseAPIClient.delete<ChatBulkDeleteResponse>(
    deleteURL,
    { body: JSON.stringify({ chat_ids: chatIds }) },
    {
      throwOnError: true,
    }
  );

  return response;
};

export const toggleChatPin = async ({
  chatId,
  pinned,
}: {
  chatId: string;
  pinned: boolean;
}) => {
  const formData = new FormData();
  formData.append('pinned', String(pinned));
  const response = await baseAPIClient.patch(
    `${CHAT_PATH}/${chatId}/pin`,
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return response;
};

export const getChatSummary = async ({
  chatId,
  messages,
  ltmSummary,
}: GetChatSummaryParams) => {
  const payload = new FormData();

  payload.append(
    'history',
    JSON.stringify({
      chat_id: chatId,
      previous_summary: ltmSummary,
      messages,
    })
  );

  const { data } = await baseAPIClient.post<Record<'summary', string>>(
    CHAT_API_URLS.CHAT_SUMMARY_URL,
    { body: payload },
    { throwOnError: true }
  );

  return data;
};

export const saveChatMemory = async ({
  chatId,
  messages,
}: SaveChatMemoryParams) => {
  const payload = new FormData();
  payload.append(
    'history',
    JSON.stringify({
      chat_id: chatId,
      messages,
    })
  );

  const { data } = await baseAPIClient.post<Record<'status', string>>(
    CHAT_API_URLS.CHAT_MEMORY_URL,
    {
      body: payload,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const updateChatThumbnail = async ({
  chatId,
  thumbnail,
}: {
  chatId: string;
  thumbnail: File;
}) => {
  const formData = new FormData();
  formData.append('thumbnail', thumbnail);
  const response = await baseAPIClient.put(
    `${CHAT_PATH}/${chatId}/thumbnail`,
    { body: formData },
    {
      throwOnError: true,
    }
  );

  return response;
};

export const getMemories = async () => {
  const { data } = await baseAPIClient.get<Memory[]>(
    `${CHAT_PATH}/memories`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const deleteMemory = async (id: string) => {
  const { data } = await baseAPIClient.delete(
    `${CHAT_PATH}/memories/${id}`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};

export const deleteAllMemories = async () => {
  const { data } = await baseAPIClient.delete(
    `${CHAT_PATH}/memories`,
    undefined,
    {
      throwOnError: true,
    }
  );

  return data;
};
