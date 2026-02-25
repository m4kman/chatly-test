import type { FeatureList } from '@repo/constants/features';
import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

import type { ChatHistoryContextState } from './chat-history-context.types';
import type { Chat, Counts } from '@/types/chat-history';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useGetChats } from '@/hooks/use-chat-history';
import { ChatHistoryQueryKeysEnum } from '@/hooks/use-chat-history/use-chat-history.constants';

import { useUserStoreContext } from '@/stores/user-store';

const ChatHistoryContext = createContext<ChatHistoryContextState | undefined>(
  undefined
);

export const ChatHistoryProvider: FC<PropsWithChildren> = ({ children }) => {
  const user = useUserStoreContext((state) => state.user);
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isDuplicating, setIsDuplicating] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<Chat[]>([]);
  const [counts, setCounts] = useState<Counts | undefined>(undefined);

  const { isLoading, data, isSuccess } = useGetChats({});
  const queryClient = useQueryClient();

  const syncUnifiedChatHistory = useCallback(async () => {
    if (!isHistoryActive || !user) return;
    queryClient.invalidateQueries({
      queryKey: [ChatHistoryQueryKeysEnum.GET_CHATS],
    });
  }, [isHistoryActive, user, queryClient]);

  const syncFeatureChatHistory = useCallback(
    async (feature: FeatureList) => {
      if (!isHistoryActive || !user) return;
      queryClient.invalidateQueries({
        queryKey: [ChatHistoryQueryKeysEnum.GET_CHATS, feature],
      });
    },
    [isHistoryActive, user, queryClient]
  );

  useEffect(() => {
    if (isSuccess && data) {
      setChatHistory(data.chats);
      setCounts(data.counts);
    }
  }, [isSuccess, data]);

  const values = useMemo(
    () => ({
      chatHistory,
      isLoading,
      syncUnifiedChatHistory,
      syncFeatureChatHistory,
      selectedChatId,
      setSelectedChatId,
      counts,
      isDuplicating,
      setIsDuplicating,
      selectedIds,
      setSelectedIds,
    }),
    [
      chatHistory,
      isLoading,
      syncUnifiedChatHistory,
      syncFeatureChatHistory,
      selectedChatId,
      counts,
      isDuplicating,
      setIsDuplicating,
      selectedIds,
      setSelectedIds,
    ]
  );

  return <ChatHistoryContext value={values}>{children}</ChatHistoryContext>;
};

export const useChatHistoryContext = () => {
  const context = use(ChatHistoryContext);

  if (context === undefined) {
    throw new Error(
      'useChatHistoryContext must be used within a ChatHistoryProvider'
    );
  }

  return context;
};
