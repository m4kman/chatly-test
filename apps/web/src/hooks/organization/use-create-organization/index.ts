import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createOrganization } from '@/services/organization-services';

import { computeGetOrganizationsQueryKey } from '../use-get-organizations';

export const useCreateOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationsQueryKey(),
      });
    },
  });
};
