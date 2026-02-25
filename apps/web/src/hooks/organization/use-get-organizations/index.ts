import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getOrganizations } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetOrganizationsQueryKey = () => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.ORGANIZATIONS,
  ];
};

export const useGetOrganizations = ({
  enabled = true,
}: {
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetOrganizationsQueryKey(),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: getOrganizations,
    enabled: !!user && enabled,
  });
};
