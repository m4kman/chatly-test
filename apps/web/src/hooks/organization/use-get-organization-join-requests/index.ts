import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getOrganizationJoinRequests } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetOrganizationJoinRequestsQueryKey = ({
  orgId,
}: {
  orgId: string | undefined;
}) => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.ORGANIZATION_JOIN_REQUESTS,
    orgId,
  ];
};

export const useGetOrganizationJoinRequests = ({
  orgId,
  enabled = true,
}: {
  orgId: string | undefined;
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetOrganizationJoinRequestsQueryKey({ orgId }),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: () => getOrganizationJoinRequests(orgId!),
    enabled: !!user && !!orgId && enabled,
  });
};
