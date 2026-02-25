import type { AcceptInvitationArgs } from '@/types/organization';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { acceptInvitation } from '@/services/organization-services';
import { computeGetOrganizationsQueryKey } from '../use-get-organizations';

export const useAcceptInvitation = ({ token }: AcceptInvitationArgs) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => acceptInvitation({ token }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationsQueryKey(),
      });
    },
  });
};
