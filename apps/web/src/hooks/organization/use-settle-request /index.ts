import type { SettleRequestArgs } from '@/types/organization';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settleRequest } from '@/services/organization-services';
import { computeGetOrganizationInvitationsQueryKey } from '../use-get-organization-invitations';
import { computeGetOrganizationsQueryKey } from '../use-get-organizations';

export const useSettleRequest = (orgId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ requestId, status }: SettleRequestArgs) =>
      settleRequest({ requestId, status }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [
          computeGetOrganizationsQueryKey(),
          computeGetOrganizationInvitationsQueryKey({ orgId }),
        ],
      });
    },
  });
};
