import type { Message as DocsMessage } from '@/types/ai-docs';
import type { UIMessage } from '@/types/chat';
import { clientEnv } from '@repo/env/client';
import { getMessages } from '@/services/chat';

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
export const checkIfUserMessageContainsFiles = (
  message: UIMessage | DocsMessage
) => {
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
export const getPromptText = (message: UIMessage | undefined) => {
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
