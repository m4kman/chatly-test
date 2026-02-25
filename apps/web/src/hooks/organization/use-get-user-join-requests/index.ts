import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getUserJoinRequests } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetUserJoinRequestsQueryKey = () => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.USER_JOIN_REQUESTS,
  ];
};

export const useGetUserJoinRequests = ({
  enabled = true,
}: {
  enabled?: boolean;
} = {}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetUserJoinRequestsQueryKey(),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: getUserJoinRequests,
    enabled: !!user && enabled,
  });
};
