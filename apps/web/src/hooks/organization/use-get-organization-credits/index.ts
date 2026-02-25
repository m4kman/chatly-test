import { ONE_HOUR_IN_MS } from '@repo/constants/time';
import { useQuery } from '@tanstack/react-query';
import { UserQueryKeys } from '@/hooks/user/user.types';
import { getOrganizationCredits } from '@/services/organization-services';
import { useOrganizationStore } from '@/stores/organization-store';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetOrganizationCreditsQueryKey = ({
  organizationId,
}: {
  organizationId: string | null;
}) => [UserQueryKeys.GET_CREDITS, organizationId];

export const useGetOrganizationCredits = () => {
  const user = useUserStoreContext((state) => state.user);
  const organizationId = useOrganizationStore((state) => state.organizationId);

  return useQuery({
    queryKey: computeGetOrganizationCreditsQueryKey({ organizationId }),
    queryFn: () => getOrganizationCredits(organizationId ?? ''),
    staleTime: ONE_HOUR_IN_MS,
    enabled: !!user && !!organizationId,
  });
};
