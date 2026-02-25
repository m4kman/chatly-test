import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { UserQueryKeys } from '../user/user.types';

export const useInvalidateFreeUserQuota = () => {
  const queryClient = useQueryClient();
  const { isSubscriptionActive } = useUserSubscriptionInfo();

  const invalidateFreeUserQuota = useCallback(() => {
    if (isSubscriptionActive) return;

    queryClient.invalidateQueries({
      queryKey: [UserQueryKeys.GET_FREE_QUOTA],
    });
  }, [isSubscriptionActive, queryClient]);

  return { invalidateFreeUserQuota };
};
