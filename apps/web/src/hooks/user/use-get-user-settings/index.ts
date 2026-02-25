import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { getUserSettings } from '@/services/user';
import { getAuthHeader, getToken } from '@/utils/auth/common';
import { UserQueryKeys } from '../user.types';

export const useGetUserSettings = ({
  enabled = true,
}: {
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [UserQueryKeys.GET_USER_SETTINGS],
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: async () => {
      const bearerToken = getToken();
      return getUserSettings(getAuthHeader(bearerToken));
    },
    enabled,
  });
};
