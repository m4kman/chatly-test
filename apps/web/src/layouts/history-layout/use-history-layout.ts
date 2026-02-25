import type { FeatureList } from '@repo/constants/features';
import type { Chat } from '@/types/chat-history';

import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { CHECKBOX_STATE } from '@repo/ui/checkbox';
import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import { useChatHistoryContext } from '@/contexts/chat-history-context';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

export const useHistoryLayout = () => {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [inSelectMode, setInSelectMode] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureList | null>(
    (searchParams.get(SEARCH_PARAM_KEYS.FEATURE) as FeatureList) || null
  );

  const { chatHistory, isLoading, counts, selectedIds, setSelectedIds } =
    useChatHistoryContext();

  const filteredChatHistory: Chat[] = useMemo(() => {
    let chats = chatHistory;

    if (selectedFeature) {
      chats = chats.filter(
        (chat) =>
          FEATURE_ID_TO_FEATURE_LIST[chat.feature_id] === selectedFeature
      );
    }

    if (!searchQuery) return chats;

    const q = searchQuery.toLowerCase();
    return chats.filter((chat) => chat.title.toLowerCase().includes(q));
  }, [searchQuery, selectedFeature, chatHistory]);

  const checkedState: boolean | 'indeterminate' = useMemo(() => {
    if (filteredChatHistory.length === 0) return false;

    const filteredIds = filteredChatHistory.map((c) => c.chat_id);
    const selectedFilteredIds = filteredIds.filter((id) =>
      selectedIds.includes(id)
    );

    if (selectedFilteredIds.length === 0) return false;
    if (selectedFilteredIds.length === filteredIds.length) return true;
    return CHECKBOX_STATE.INDETERMINATE;
  }, [filteredChatHistory, selectedIds]);

  const toggleId = useCallback(
    (id: string) => {
      setInSelectMode(true);
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    },
    [setSelectedIds]
  );

  const selectAll = useCallback(() => {
    setSelectedIds((prev) => {
      const filteredIds = filteredChatHistory.map((c) => c.chat_id);
      const allFilteredSelected = filteredIds.every((id) => prev.includes(id));

      if (allFilteredSelected) {
        return prev.filter((id) => !filteredIds.includes(id));
      }
      const newIds = filteredIds.filter((id) => !prev.includes(id));
      return [...prev, ...newIds];
    });

    setInSelectMode(true);
  }, [filteredChatHistory, setSelectedIds]);

  const clearAll = useCallback(() => {
    setSelectedIds([]);
    setInSelectMode(false);
  }, [setSelectedIds]);

  return {
    filteredChatHistory,
    areChatsLoading: isLoading,
    counts,
    searchQuery,
    setSearchQuery,
    selectedFeature,
    setSelectedFeature,
    inSelectMode,
    setInSelectMode,
    selectedIds,
    toggleId,
    selectAll,
    clearAll,
    checkedState,
    isEmpty: filteredChatHistory.length === 0,
  };
};
