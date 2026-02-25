import { useMutation, useQueryClient } from '@tanstack/react-query';

import { joinOrganization } from '@/services/organization-services';

import { computeGetUserJoinRequestsQueryKey } from '../use-get-user-join-requests';

export const useJoinOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: joinOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: computeGetUserJoinRequestsQueryKey(),
      });
    },
  });
};
