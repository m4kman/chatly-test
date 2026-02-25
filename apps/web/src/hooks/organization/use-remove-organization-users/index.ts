import { useMutation, useQueryClient } from '@tanstack/react-query';

import { removeOrganizationUser } from '@/services/organization-services';

import { computeGetOrganizationUsersQueryKey } from '../use-get-organization-users';
import { computeGetOrganizationsQueryKey } from '../use-get-organizations';

interface RemoveOrganizationUsersArgs {
  orgId: string;
  userIds: string[];
}

export const useRemoveOrganizationUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orgId, userIds }: RemoveOrganizationUsersArgs) =>
      Promise.all(
        userIds.map((userId) => removeOrganizationUser({ orgId, userId }))
      ),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationUsersQueryKey(variables.orgId),
      });
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationsQueryKey(),
      });
    },
  });
};
