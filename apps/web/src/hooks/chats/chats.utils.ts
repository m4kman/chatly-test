import type { Group, GroupedChats } from '@/hooks/chats/chats.types';
import type { GetAllChatsResponse } from '@/services/chat/chat-service.types';

import type { Chat } from '@/types/chat-history';
import { THIRTY_DAYS_AGO, TODAY, WEEK, YESTERDAY } from '@repo/constants/date';

import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { CHAT_HISTORY_GROUPS } from '@/hooks/chats/chats.types';

dayjs.extend(isSameOrAfter);

/*
 * Gets the key for grouping chats by date
 * @returns {string} - Key for grouping chats by date
 */
const getGroupKey = ({
  chatDate,
  isPinned,
}: {
  chatDate: dayjs.Dayjs;
  isPinned: boolean;
}): Group => {
  let groupKey: string;

  if (isPinned) {
    groupKey = CHAT_HISTORY_GROUPS.PINNED;
  } else if (chatDate.isSame(TODAY, 'day')) {
    groupKey = CHAT_HISTORY_GROUPS.TODAY;
  } else if (chatDate.isSame(YESTERDAY, 'day')) {
    groupKey = CHAT_HISTORY_GROUPS.YESTERDAY;
  } else if (chatDate.isSameOrAfter(WEEK, 'day')) {
    groupKey = CHAT_HISTORY_GROUPS.PREVIOUS_WEEK;
  } else if (chatDate.isSameOrAfter(THIRTY_DAYS_AGO, 'day')) {
    groupKey = CHAT_HISTORY_GROUPS.PREVIOUS_30_DAYS;
  } else {
    // For older chats, group by month
    groupKey = chatDate.format('MMMM YYYY');
  }

  return groupKey;
};

/**
 * Groups pre-sorted chats by time periods, including pinned chats
 * @param {Array<Chat>} chatList - Array of pre-sorted chats (newest to oldest)
 * @returns {GroupedChats} - Array of grouped chats by time period
 */
export const groupChats = (chatList: Chat[]): GroupedChats => {
  const groups: GroupedChats = {};

  chatList.forEach((chat) => {
    const chatDate = dayjs(chat.updated_at);

    const groupKey = getGroupKey({ chatDate, isPinned: chat.pinned });

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(chat);
  });

  if (groups[CHAT_HISTORY_GROUPS.PINNED])
    return {
      [CHAT_HISTORY_GROUPS.PINNED]: groups[CHAT_HISTORY_GROUPS.PINNED],
      ...groups,
    };

  return groups;
};

/**
 * Sorts chats by date in descending order
 * @param {GetAllChatsResponse} chats - Response containing chats to be sorted
 * @returns {Array<Chat>} - Array of sorted chats
 */
export const sortChats = (chats: GetAllChatsResponse): Chat[] => {
  const sortedChats = chats.chats.sort(
    (a, b) => dayjs(b.updated_at).valueOf() - dayjs(a.updated_at).valueOf()
  );

  return sortedChats;
};

export function cleanChatTitles(chats: Chat[]): Chat[];
export function cleanChatTitles(groupedChats: GroupedChats): GroupedChats;
export function cleanChatTitles(
  input: Chat[] | GroupedChats
): Chat[] | GroupedChats {
  // Handle array of chats
  if (Array.isArray(input)) {
    return input.map((chat) => ({
      ...chat,
      title: chat.title
        // Remove escaped quotes and backslashes
        .replace(/\\"/g, '')
        // Remove starting and ending quotes if they exist
        .replace(/^"(.*)"$/, '$1')
        .trim(),
    }));
  }

  // Handle grouped chats
  const cleanedGroups: GroupedChats = {};

  Object.entries(input).forEach(([date, chats]) => {
    cleanedGroups[date] = chats.map((chat) => ({
      ...chat,
      title: chat.title
        // Remove escaped quotes and backslashes
        .replace(/\\"/g, '')
        // Remove starting and ending quotes if they exist
        .replace(/^"(.*)"$/, '$1')
        .trim(),
    }));
  });

  return cleanedGroups;
}
