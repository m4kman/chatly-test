'use client';

import { useQueryClient } from '@tanstack/react-query';

import { computeOrganizationDetailsQueryKey } from '@/hooks/organization/use-get-organization-details';
import { computeGetOrganizationsQueryKey } from '@/hooks/organization/use-get-organizations';

export const useHandleOrganizationEvents = () => {
  const queryClient = useQueryClient();

  const handleOrganizationUpdateEvent = (orgId: string | undefined) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationsQueryKey(),
    });
    queryClient.invalidateQueries({
      queryKey: computeOrganizationDetailsQueryKey({ orgId }),
    });
  };

  const handleOrganizationDeleteEvent = () => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationsQueryKey(),
    });
  };

  return {
    handleOrganizationUpdateEvent,
    handleOrganizationDeleteEvent,
  };
};
