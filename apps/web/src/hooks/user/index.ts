import { useMutation, useQuery } from '@tanstack/react-query';

import { getFreeUserQuota, updateUserSettings } from '@/services/user';

import { useUserStoreContext } from '@/stores/user-store';
import { UserQueryKeys } from './user.types';

export const useUpdateUserSettings = () =>
  useMutation({
    mutationKey: [UserQueryKeys.UPDATE_SETTINGS],
    mutationFn: updateUserSettings,
  });

export const useGetFreeUserQuota = () => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: [UserQueryKeys.GET_FREE_QUOTA],
    queryFn: getFreeUserQuota,
    enabled: !!user,
  });
};
