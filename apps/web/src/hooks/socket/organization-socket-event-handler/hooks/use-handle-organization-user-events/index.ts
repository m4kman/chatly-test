'use client';

import { useQueryClient } from '@tanstack/react-query';

import { computeGetOrganizationUsersQueryKey } from '@/hooks/organization/use-get-organization-users';
import { computeGetOrganizationsQueryKey } from '@/hooks/organization/use-get-organizations';

export const useHandleOrganizationUserEvents = () => {
  const queryClient = useQueryClient();

  const handleOrganizationUserCreateEvent = (orgId: string | undefined) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationUsersQueryKey(orgId),
    });
  };

  const handleOrganizationUserUpdateEvent = (orgId: string | undefined) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationUsersQueryKey(orgId),
    });
  };

  const handleOrganizationUserDeleteEvent = (orgId: string | undefined) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationUsersQueryKey(orgId),
    });
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationsQueryKey(),
    });
  };

  return {
    handleOrganizationUserCreateEvent,
    handleOrganizationUserUpdateEvent,
    handleOrganizationUserDeleteEvent,
  };
};
