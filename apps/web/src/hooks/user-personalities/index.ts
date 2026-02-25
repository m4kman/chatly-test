import type {
  CreateUserPersonalityParams,
  UpdateUserPersonalityParmas,
} from '@/services/user/user-service.types';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createUserPersonality,
  deleteUserPersonality,
  getUserPersonalities,
  updateUserPersonality,
} from '@/services/user';
import { useUserStoreContext } from '@/stores/user-store';

import { UserPersonalitiesQueryKeys } from './user-personalities.constants';

export const useGetUserPersonalities = () => {
  const user = useUserStoreContext((state) => state.user);
  return useQuery({
    queryKey: [UserPersonalitiesQueryKeys.GET_ALL],
    queryFn: getUserPersonalities,
    staleTime: 5 * 60 * 1000,
    enabled: !!user,
  });
};

export const useCreateUserPersonality = () =>
  useMutation({
    mutationKey: [UserPersonalitiesQueryKeys.CREATE],
    mutationFn: (params: CreateUserPersonalityParams) =>
      createUserPersonality(params),
  });

export const useUpdateUserPersonality = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [UserPersonalitiesQueryKeys.UPDATE],
    mutationFn: (params: UpdateUserPersonalityParmas) =>
      updateUserPersonality(params),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [UserPersonalitiesQueryKeys.GET_ALL],
      });
    },
  });
};

export const useDeleteUserPersonality = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [UserPersonalitiesQueryKeys.DELETE],
    mutationFn: (id: string) => deleteUserPersonality(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [UserPersonalitiesQueryKeys.GET_ALL],
      });
    },
  });
};
