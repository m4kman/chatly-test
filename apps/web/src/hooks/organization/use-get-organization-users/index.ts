import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getOrganizationUsers } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetOrganizationUsersQueryKey = (
  orgId: string | undefined
) => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.ORGANIZATION_USERS,
    orgId,
  ];
};

export const useGetOrganizationUsers = ({
  orgId,
  enabled = true,
}: {
  orgId: string | undefined;
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetOrganizationUsersQueryKey(orgId),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: () => getOrganizationUsers(orgId!),
    enabled: !!user && !!orgId && enabled,
  });
};
