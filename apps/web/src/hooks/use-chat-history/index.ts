import type { ApiFeatureKey } from '@/types/chat';

import { useQuery } from '@tanstack/react-query';
import { getAllChats } from '@/services/chat';

import { ChatHistoryQueryKeysEnum } from './use-chat-history.constants';

export const useGetChats = ({
  searchTerm,
  feature,
}: {
  searchTerm?: string;
  feature?: ApiFeatureKey;
}) => {
  const { data, isLoading, isSuccess } = useQuery({
    queryKey: [ChatHistoryQueryKeysEnum.GET_CHATS, searchTerm, feature],
    queryFn: () => getAllChats({ searchTerm, feature }),
  });

  return {
    data,
    isLoading,
    isSuccess,
  };
};
