'use client';

import { useQueryClient } from '@tanstack/react-query';

import { UserQueryKeys } from '@/hooks/user/user.types';

export const useHandleOrganizationCreditEvents = () => {
  const queryClient = useQueryClient();

  const handleOrganizationCreditConsumedEvent = () => {
    queryClient.invalidateQueries({
      queryKey: [UserQueryKeys.GET_CREDITS],
    });
  };

  const handleOrganizationCreditRevertedEvent = () => {
    queryClient.invalidateQueries({
      queryKey: [UserQueryKeys.GET_CREDITS],
    });
  };

  return {
    handleOrganizationCreditConsumedEvent,
    handleOrganizationCreditRevertedEvent,
  };
};
