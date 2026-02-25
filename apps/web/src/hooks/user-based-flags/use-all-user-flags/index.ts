import type { GetAllUserFlagsResponse } from '@/services/user-based-flag-services/user-based-flag-services.types';
import { useQuery } from '@tanstack/react-query';

import { getAllUserFlags } from '@/services/user-based-flag-services';

import { UserBasedFlagsQueryKeysEnum } from '../use-user-based-flags-service/use-user-based-flags-service.types';

export const useAllUserFlags = () => {
  return useQuery<GetAllUserFlagsResponse>({
    queryKey: [UserBasedFlagsQueryKeysEnum.ALL_USER_FLAGS],
    queryFn: () => getAllUserFlags().catch(() => ({ flags: [] })),
  });
};
