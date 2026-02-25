import type { FeatureList } from '@repo/constants/features';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { useIsClient } from 'usehooks-ts';
import { useShallow } from 'zustand/react/shallow';
import { useSidebar } from '@/components/sidebar';
import { useGetChats } from '@/hooks/use-chat-history';
import { useUserStoreContext } from '@/stores/user-store';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

export const useHistorySection = () => {
  const { isSidebarClosed } = useSidebar();
  const { user, subscription } = useUserStoreContext(
    useShallow((state) => ({
      user: state.user,
      subscription: state.subscription,
    }))
  );
  const [selectedFeature, setSelectedFeature] = useState<FeatureList | null>(
    null
  );
  const [historyFilterOpen, setHistoryFilterOpen] = useState(false);

  const router = useRouter();
  const isClient = useIsClient();
  const { isLoading, data } = useGetChats({});
  const [seenChatIds, setSeenChatIds] = useState<readonly string[]>([]);
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  const filteredChatHistory = useMemo(() => {
    return data?.chats.filter((chat) => {
      if (selectedFeature === null) {
        return true;
      }
      return FEATURE_ID_TO_FEATURE_LIST[chat.feature_id] === selectedFeature;
    });
  }, [data, selectedFeature]);

  const displayedChats = useMemo(() => {
    if (!filteredChatHistory) return undefined;
    return [...filteredChatHistory]
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned))
      .slice(0, 20);
  }, [filteredChatHistory]);

  useEffect(() => {
    if (data?.chats && !initialLoadDone) {
      setSeenChatIds(data.chats.map((chat) => chat.chat_id));
      setInitialLoadDone(true);
    }
  }, [data?.chats, initialLoadDone]);

  useEffect(() => {
    if (!initialLoadDone || !displayedChats) return;
    setSeenChatIds((prev) => {
      const next = new Set(prev);
      for (const chat of displayedChats) {
        next.add(chat.chat_id);
      }
      return next.size > prev.length ? [...next] : prev;
    });
  }, [initialLoadDone, displayedChats]);

  return {
    filteredChatHistory,
    displayedChats,
    isSidebarClosed,
    user,
    subscription,
    selectedFeature,
    setSelectedFeature,
    router,
    historyFilterOpen,
    setHistoryFilterOpen,
    isClient,
    seenChatIds,
    initialLoadDone,
    isLoading,
    data,
  };
};
