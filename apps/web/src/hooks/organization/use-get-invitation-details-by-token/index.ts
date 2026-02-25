import { useQuery } from '@tanstack/react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/constants/organization';
import { getInvitationDetailsByToken } from '@/services/organization-services';

const computeGetInvitationDetailsByTokenQueryKey = (token: string) => {
  return [ORGANIZATION_QUERY_KEYS.INVITATION_DETAILS, token];
};

export const useGetInvitationDetailsByToken = ({
  token,
  enabled = true,
}: {
  token: string;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: computeGetInvitationDetailsByTokenQueryKey(token),
    queryFn: () => getInvitationDetailsByToken({ token }),
    enabled: !!token && enabled,
  });
};
