import type { GetInvitationTokenArgs } from '@/types/organization';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getInvitationToken } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetInvitationTokenQueryKey = (orgId?: string) => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.INVITATION_TOKEN,
    ...(orgId ? [orgId] : []),
  ];
};

export const useGetInvitationToken = ({
  orgId,
  enabled = true,
}: GetInvitationTokenArgs) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetInvitationTokenQueryKey(orgId),
    queryFn: () => getInvitationToken({ orgId }),
    enabled: !!user && !!orgId && enabled,
    staleTime: 0,
  });
};
