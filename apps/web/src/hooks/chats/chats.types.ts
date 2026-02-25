import type { Chat } from '@/types/chat-history';

export enum ChatsQueryKeysEnum {
  GET_CHATS = 'get-chats',
  GET_MESSAGES = 'get-messages',
  GET_CHAT_MESSAGES = 'get-chat-messages',
  GET_TITLE = 'get-title',
  SAVE_TITLE = 'save-title',
  GET_CHAT_SUMMARY = 'get-chat-summary',
}

export const CHAT_HISTORY_GROUPS = {
  PINNED: 'Pinned',
  TODAY: 'Today',
  YESTERDAY: 'Yesterday',
  PREVIOUS_WEEK: 'Previous 7 days',
  PREVIOUS_30_DAYS: 'Previous 30 days',
} as const;

export type Group =
  | (typeof CHAT_HISTORY_GROUPS)[keyof typeof CHAT_HISTORY_GROUPS]
  | string;

export type GroupedChats = Record<Group, Chat[]>;

export interface PinnedChats {
  chatId: string;
  title: string;
}
