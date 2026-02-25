import type { Chat } from '@/types/chat-history';

export const isChatInHistory = ({
  chatId,
  chatHistory,
}: {
  chatId: string;
  chatHistory: Chat[];
}) => {
  return chatHistory.find((chat) => chat.chat_id === chatId);
};
