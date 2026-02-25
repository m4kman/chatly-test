import { THIRTY_MINUTES_IN_MS } from '@repo/constants/time';

import { useQuery } from '@tanstack/react-query';
import { SubscriptionQueryKeysEnum } from '@/hooks/payment/subscription/query-keys';
import { getUserSubscription } from '@/services/payment-services/user';
import { getAuthHeader, getToken } from '@/utils/auth/common';

export const computeGetOrganizationCreditsQueryKey = ({
  orgId,
}: {
  orgId: string | null;
}) => [SubscriptionQueryKeysEnum.GET_USER_SUBSCRIPTION, orgId];

export const useGetUserSubscription = ({
  orgId,
  enabled = true,
}: {
  orgId: string;
  enabled?: boolean;
}) =>
  useQuery({
    queryKey: computeGetOrganizationCreditsQueryKey({ orgId }),
    staleTime: THIRTY_MINUTES_IN_MS,
    queryFn: async () => {
      const bearerToken = getToken();
      return getUserSubscription({
        orgId,
        headers: getAuthHeader(bearerToken),
      });
    },
    enabled: !!orgId && enabled,
  });
