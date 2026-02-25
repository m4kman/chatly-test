import type { Message as DocsMessage } from '@/types/ai-docs';
import type { Chat } from '@/types/chat-history';
import { API_FEATURE_KEYS } from '@repo/constants/common';
import { clientEnv } from '@repo/env/client';
import { cleanChatTitles, sortChats } from '@/hooks/chats/chats.utils';
import { getAllChats, getMessages } from '@/services/chat';

export const checkIfChatIdExists = ({
  chatId,
  chats,
}: {
  chatId: string;
  chats: Chat[];
}): boolean => {
  return chats.some((chat) => chat.chat_id === chatId);
};

export const getParsedChats = async (): Promise<Chat[]> => {
  const data = await getAllChats({ feature: API_FEATURE_KEYS.DOC_CHAT });

  if (!data) {
    return [];
  }

  const sortedChats = sortChats(data);

  const chatsWithCleanedTitle = cleanChatTitles(sortedChats);

  return chatsWithCleanedTitle;
};

export const getChatMessages = async (id?: string) => {
  if (id) {
    const messages = await getMessages(id);

    return messages;
  }

  return null;
};

/**
 * Checks if a user message contains files or image URLs.
 *
 * @param message - The message object to check
 * @returns A boolean indicating whether the message contains files or image URLs
 *
 * @remarks
 * This function only checks messages with a 'user' role.
 * It considers both 'file' and 'image_url' content types as files.
 */
export const checkIfUserMessageContainsFiles = (message: DocsMessage) => {
  if (message.role !== 'user') return false;

  let hasFiles = false;

  message.content.forEach((content) => {
    if (content.type === 'file' || content.type === 'image_url')
      hasFiles = true;
  });

  return hasFiles;
};

/**
 * Gets the prompt text from a message.
 *
 * @param message - The message object to get the prompt text from
 * @returns The prompt text
 */
export const getPromptText = (message: DocsMessage | undefined) => {
  if (!message) return '';

  if (message.role === 'assistant') {
    return message.content.token;
  }

  if (message.content[0].type === 'text') {
    return message.content[0].text;
  }

  return '';
};

/**
 *
 * Gets the favicon of the citation domain
 *
 * @param url - The url of the citation
 * @returns The favicon url
 */

export const getCitationFavicon = (url: string) =>
  `${clientEnv.NEXT_PUBLIC_FAVICON_URL}${encodeURIComponent(url)}`;
