import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { deleteAllMemories, deleteMemory, getMemories } from '@/services/chat';

import { MemoryQueryKeys } from './memory.constants';

export const useGetMemories = () =>
  useQuery({
    queryKey: [MemoryQueryKeys.GET_ALL_MEMORIES],
    queryFn: getMemories,
  });

export const useDeleteAllMemories = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [MemoryQueryKeys.DELETE_ALL],
    mutationFn: deleteAllMemories,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [MemoryQueryKeys.GET_ALL_MEMORIES],
      });
    },
  });
};

export const useDeleteMemory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [MemoryQueryKeys.DELETE_MEMORY],
    mutationFn: (id: string) => deleteMemory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [MemoryQueryKeys.GET_ALL_MEMORIES],
      });
    },
  });
};
