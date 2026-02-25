'use client';

import { useQueryClient } from '@tanstack/react-query';

import { computeGetOrganizationInvitationsQueryKey } from '@/hooks/organization/use-get-organization-invitations';

export const useHandleOrganizationUserInvitationEvents = () => {
  const queryClient = useQueryClient();

  const handleOrganizationUserInvitationSentEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationInvitationsQueryKey({ orgId }),
    });
  };

  const handleOrganizationUserInvitationAcceptedEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationInvitationsQueryKey({ orgId }),
    });
  };

  const handleOrganizationUserInvitationDeletedEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationInvitationsQueryKey({ orgId }),
    });
  };

  return {
    handleOrganizationUserInvitationAcceptedEvent,
    handleOrganizationUserInvitationDeletedEvent,
    handleOrganizationUserInvitationSentEvent,
  };
};
