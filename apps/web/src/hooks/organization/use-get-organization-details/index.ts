import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getOrganizationDetails } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeOrganizationDetailsQueryKey = ({
  orgId,
}: {
  orgId: string | undefined;
}) => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.ORGANIZATION_DETAILS,
    orgId ?? '',
  ];
};

export const useGetOrganizationDetails = ({
  orgId,
  enabled = true,
}: {
  orgId: string;
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeOrganizationDetailsQueryKey({ orgId }),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: () => getOrganizationDetails(orgId!),
    enabled: !!user && !!orgId && enabled,
  });
};
