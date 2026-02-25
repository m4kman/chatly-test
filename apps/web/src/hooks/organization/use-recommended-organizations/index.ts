import { useQuery } from '@tanstack/react-query';

import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getRecommendedOrganizations } from '@/services/organization-services';
import { useUserStoreContext } from '@/stores/user-store';

export const computeGetRecommendedOrganizationsQueryKey = () => {
  return [
    ORGANIZATION_QUERY_KEYS.ORGS_BASE_TAG,
    ORGANIZATION_QUERY_KEYS.RECOMMENDED_ORGANIZATIONS,
  ];
};

export const useRecommendedOrganizations = ({
  enabled = true,
}: {
  enabled?: boolean;
}) => {
  const user = useUserStoreContext((state) => state.user);
  return useQuery({
    queryKey: computeGetRecommendedOrganizationsQueryKey(),
    queryFn: getRecommendedOrganizations,
    enabled: !!user && enabled,
  });
};
