import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getOrganizationInvitations } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetOrganizationInvitationsQueryKey = ({
  orgId,
}: {
  orgId: string | undefined;
}) => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.INVITATIONS,
    orgId,
  ];
};

export const useGetOrganizationInvitations = ({
  orgId,
  enabled = true,
}: {
  orgId: string | undefined;
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);

  return useQuery({
    queryKey: computeGetOrganizationInvitationsQueryKey({ orgId }),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: () => getOrganizationInvitations(orgId!),
    enabled: !!user && !!orgId && enabled,
  });
};
