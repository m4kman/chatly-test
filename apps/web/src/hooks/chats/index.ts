'use client';

import type { UIMessage } from '@/types/chat';

import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ChatsQueryKeysEnum } from '@/hooks/chats/chats.types';
import {
  bulkDeleteChats,
  deleteChat,
  getChatSummary,
  getMessages,
  saveChatMemory,
  saveChatTitle,
} from '@/services/chat';
import { useUserStoreContext } from '@/stores/user-store';

import { getChatMessages } from '@/utils/chat';
import { MemoryQueryKeys } from '../memory/memory.constants';

export const useGetMessages = () => {
  const user = useUserStoreContext((state) => state.user);
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  return useQuery({
    queryKey: [ChatsQueryKeysEnum.GET_MESSAGES],
    queryFn: () => getChatMessages(user?.id),
    enabled: isHistoryActive,
  });
};

export const useSaveTitle = ({
  id,
  messages,
}: {
  id: string;
  messages: UIMessage[];
}) => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );
  return useQuery({
    queryKey: [ChatsQueryKeysEnum.GET_TITLE],
    queryFn: () => saveChatTitle({ id, messages }),
    enabled: isHistoryActive,
  });
};

export const useDeleteChat = () => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );
  const mutation = useMutation({
    mutationFn: (chatId: string) => {
      if (isHistoryActive) {
        return deleteChat(chatId);
      }
      return Promise.reject(new Error('History is not active'));
    },
  });
  return mutation;
};

export const useBulkDeleteChats = () => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  const mutation = useMutation({
    mutationFn: (chatIds: string[]) => {
      if (isHistoryActive) {
        return bulkDeleteChats(chatIds);
      }
      return Promise.reject(new Error('History is not active'));
    },
  });
  return mutation;
};

export const useGetChatSummary = () =>
  useMutation({
    mutationKey: [ChatsQueryKeysEnum.GET_CHAT_SUMMARY],
    mutationFn: getChatSummary,
  });

export const useGetChatMessages = ({
  chatId,
  enabled = true,
}: {
  chatId?: string;
  enabled?: boolean;
}) => {
  const isHistoryActive = useRemoteConfigStoreContext(
    (state) => state.isHistoryActive
  );

  return useQuery({
    queryKey: [ChatsQueryKeysEnum.GET_CHAT_MESSAGES, chatId],
    queryFn: async () => getMessages(chatId!),
    select: (response) => response.data.messages,
    enabled: !!chatId && enabled && isHistoryActive,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateMemory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [MemoryQueryKeys.UPDATE_MEMORY],
    mutationFn: saveChatMemory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [MemoryQueryKeys.GET_ALL_MEMORIES],
      });
    },
  });
};
