import { useMutation, useQueryClient } from '@tanstack/react-query';

import { cancelInvitation } from '@/services/organization-services';

import { computeGetOrganizationInvitationsQueryKey } from '../use-get-organization-invitations';

export const useCancelInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelInvitation,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationInvitationsQueryKey({
          orgId: variables.orgId,
        }),
      });
    },
  });
};
