import { COOKIE_KEYS } from '@repo/constants/cookie-keys';

import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';
import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { getMe } from '@/services/auth-services/user';
import { getAuthHeader, getToken } from '@/utils/auth/common';
import { UserQueryKeys } from '../user.types';

export const useGetUser = () => {
  return useQuery({
    queryKey: [UserQueryKeys.GET_USER],
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: async () => {
      const bearerToken = getToken();
      const user = await getMe(getAuthHeader(bearerToken));

      return {
        ...user,
        isPassword: Cookies.get(COOKIE_KEYS.IS_PASSWORD) === 'true',
      };
    },
  });
};
