import type {
  GroupedChats,
  ImageGenHistoryGroup,
  ImageGenHistoryItem,
} from '@/types/image-generation';
import { THIRTY_DAYS_AGO, TODAY, WEEK, YESTERDAY } from '@repo/constants/date';
import dayjs from 'dayjs';

import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { IMAGE_GEN_HISTORY_GROUPS } from '@/types/image-generation';

dayjs.extend(isSameOrAfter);

/**
 * Gets the key for grouping image gen chats by date
 * @returns {string} - Key for grouping chats by date
 */
const getGroupKey = ({
  chatDate,
  isPinned,
}: {
  chatDate: dayjs.Dayjs;
  isPinned: boolean;
}): ImageGenHistoryGroup => {
  let groupKey: string;

  if (isPinned) {
    groupKey = IMAGE_GEN_HISTORY_GROUPS.PINNED;
  } else if (chatDate.isSame(TODAY, 'day')) {
    groupKey = IMAGE_GEN_HISTORY_GROUPS.TODAY;
  } else if (chatDate.isSame(YESTERDAY, 'day')) {
    groupKey = IMAGE_GEN_HISTORY_GROUPS.YESTERDAY;
  } else if (chatDate.isSameOrAfter(WEEK, 'day')) {
    groupKey = IMAGE_GEN_HISTORY_GROUPS.PREVIOUS_WEEK;
  } else if (chatDate.isSameOrAfter(THIRTY_DAYS_AGO, 'day')) {
    groupKey = IMAGE_GEN_HISTORY_GROUPS.PREVIOUS_30_DAYS;
  } else {
    // For older chats, group by month
    groupKey = chatDate.format('MMMM YYYY');
  }

  return groupKey;
};

/**
 * Groups pre-sorted image gen chats by time periods
 * @param {Array<ImageGenHistoryItem>} chatList - Array of pre-sorted chats (newest to oldest)
 * @returns {GroupedChats} - Array of grouped chats by time period
 */
export const groupImageGenChats = (
  chatList: ImageGenHistoryItem[]
): GroupedChats => {
  const groups: GroupedChats = {};

  chatList.forEach((chat) => {
    const chatDate = dayjs(chat.updated_at);

    const groupKey = getGroupKey({ chatDate, isPinned: chat.pinned });

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(chat);
  });

  if (groups[IMAGE_GEN_HISTORY_GROUPS.PINNED])
    return {
      [IMAGE_GEN_HISTORY_GROUPS.PINNED]:
        groups[IMAGE_GEN_HISTORY_GROUPS.PINNED],
      ...groups,
    };

  return groups;
};

/**
 * Sorts image gen chats by date in descending order
 * @param {Array<ImageGenHistoryItem>} chatList - Array of chats to be sorted
 * @returns {Array<ImageGenHistoryItem>} - Array of sorted chats
 */
export const sortImageGenChats = (
  chatList: ImageGenHistoryItem[]
): ImageGenHistoryItem[] => {
  return [...chatList].sort(
    (a, b) => dayjs(b.updated_at).valueOf() - dayjs(a.updated_at).valueOf()
  );
};

/**
 * Cleans up chat titles by removing extra quotations and backslashes in grouped chats
 * @param {GroupedChats} groupedChats - Array of grouped chat objects
 * @returns {GroupedChats} - Grouped chats object with cleaned titles
 */
export const cleanImageGenChatTitles = (
  groupedChats: GroupedChats
): GroupedChats => {
  const cleanedGroups: GroupedChats = {};

  Object.entries(groupedChats).forEach(([date, chats]) => {
    cleanedGroups[date] = chats.map((chat) => ({
      ...chat,
      title: chat.title
        // Remove escaped quotes and backslashes
        .replaceAll('\\"', '')
        // Remove starting and ending quotes if they exist
        .replace(/^"(.*)"$/, '$1')
        .trim(),
    }));
  });

  return cleanedGroups;
};

/**
 * Parses raw image gen history from API response
 * @param {Array<ImageGenHistoryItem>} data - Raw data from API
 * @returns {GroupedChats} - Parsed and grouped image gen history
 */
export const getParsedImageGenHistory = (
  data: ImageGenHistoryItem[]
): GroupedChats => {
  if (!data || data.length === 0) {
    return {};
  }

  const sortedChats = sortImageGenChats(data);
  const groupedChats = groupImageGenChats(sortedChats);
  const chatsWithCleanedTitle = cleanImageGenChatTitles(groupedChats);

  return chatsWithCleanedTitle;
};
