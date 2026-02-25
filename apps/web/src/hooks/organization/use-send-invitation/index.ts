import { useMutation, useQueryClient } from '@tanstack/react-query';

import { sendInvitation } from '@/services/organization-services';

import { computeGetOrganizationInvitationsQueryKey } from '../use-get-organization-invitations';

export const useSendInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendInvitation,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationInvitationsQueryKey({
          orgId: variables.orgId,
        }),
      });
    },
  });
};
