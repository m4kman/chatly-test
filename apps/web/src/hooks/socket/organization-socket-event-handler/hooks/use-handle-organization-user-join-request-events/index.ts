'use client';

import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';

import { useQueryClient } from '@tanstack/react-query';
import { useQueryState } from 'nuqs';
import { computeOrganizationDetailsQueryKey } from '@/hooks/organization/use-get-organization-details';
import { computeGetOrganizationJoinRequestsQueryKey } from '@/hooks/organization/use-get-organization-join-requests';
import { computeGetUserJoinRequestsQueryKey } from '@/hooks/organization/use-get-user-join-requests';

export const useHandleOrganizationUserJoinRequestEvents = () => {
  const queryClient = useQueryClient();

  const [targetOrgId] = useQueryState(SEARCH_PARAM_KEYS.INVITE_ORG_ID);

  const handleOrganizationUserJoinRequestAcceptedEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationJoinRequestsQueryKey({ orgId }),
    });
    queryClient.invalidateQueries({
      queryKey: computeGetUserJoinRequestsQueryKey(),
    });

    queryClient.invalidateQueries({
      queryKey: computeOrganizationDetailsQueryKey({
        orgId: targetOrgId ?? '',
      }),
    });
  };

  const handleOrganizationUserJoinRequestCancelledEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationJoinRequestsQueryKey({ orgId }),
    });
    queryClient.invalidateQueries({
      queryKey: computeGetUserJoinRequestsQueryKey(),
    });
    queryClient.invalidateQueries({
      queryKey: computeOrganizationDetailsQueryKey({
        orgId: targetOrgId ?? '',
      }),
    });
  };

  const handleOrganizationUserJoinRequestPendingEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationJoinRequestsQueryKey({ orgId }),
    });
    queryClient.invalidateQueries({
      queryKey: computeGetUserJoinRequestsQueryKey(),
    });
    queryClient.invalidateQueries({
      queryKey: computeOrganizationDetailsQueryKey({
        orgId: targetOrgId ?? '',
      }),
    });
  };

  const handleOrganizationUserJoinRequestRejectedEvent = (
    orgId: string | undefined
  ) => {
    queryClient.invalidateQueries({
      queryKey: computeGetOrganizationJoinRequestsQueryKey({ orgId }),
    });
    queryClient.invalidateQueries({
      queryKey: computeGetUserJoinRequestsQueryKey(),
    });
    queryClient.invalidateQueries({
      queryKey: computeOrganizationDetailsQueryKey({
        orgId: targetOrgId ?? '',
      }),
    });
  };

  return {
    handleOrganizationUserJoinRequestAcceptedEvent,
    handleOrganizationUserJoinRequestCancelledEvent,
    handleOrganizationUserJoinRequestPendingEvent,
    handleOrganizationUserJoinRequestRejectedEvent,
  };
};
