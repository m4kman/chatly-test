import type { REQUEST_STATUS } from '../create-team-modal/teams.constants';
import type { Organization } from '@/schemas/organization-schema';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useCallback, useState } from 'react';
import { toast } from '@/components/toast';
import { useOrganizationContext } from '@/contexts/organization-context';
import { computeGetOrganizationCreditsQueryKey } from '@/hooks/organization/use-get-organization-credits';
import {
  computeGetOrganizationJoinRequestsQueryKey,
  useGetOrganizationJoinRequests,
} from '@/hooks/organization/use-get-organization-join-requests';
import { useSettleRequest } from '@/hooks/organization/use-settle-request ';
import { useGetUserSubscription } from '@/hooks/subscription/use-get-user-subscription';
import { useOrganizationStore } from '@/stores/organization-store';

export const useSwitchTeam = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const openDialog = useDialogStore((state) => state.openDialog);
  const [, setTargetOrgId] = useQueryState(SEARCH_PARAM_KEYS.INVITE_ORG_ID);
  const queryClient = useQueryClient();

  const { data: organizations, selectedOrganization } =
    useOrganizationContext();
  const selectOrganization = useOrganizationStore(
    (state) => state.selectOrganization
  );
  const { refetch: refetchUserSubscription } = useGetUserSubscription({
    orgId: selectedOrganization?.id ?? '',
    enabled: !!selectedOrganization?.id,
  });

  const {
    data: joinRequests,
    isPending: isPendingGetOrganizationJoinRequests,
  } = useGetOrganizationJoinRequests({
    orgId: selectedOrganization?.id,
    enabled: !!selectedOrganization?.id && isOpen,
  });

  const { mutate: settleRequestMutation, isPending: isPendingSettleRequest } =
    useSettleRequest(selectedOrganization?.id ?? '');

  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open);
  }, []);

  const handleInvite = (orgId: string) => {
    setTargetOrgId(orgId);
    openDialog(DialogName.INVITE_MEMBER_DIALOG);
  };

  const handleJoinOrCreateTeam = () => {
    openDialog(DialogName.JOIN_TEAM_DIALOG);
  };

  const handleSettleRequest = (
    requestId: number,
    status: (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS]
  ) => {
    settleRequestMutation(
      { requestId, status },
      {
        onError: () => {
          toast.error('Failed to settle request');
        },
      }
    );
  };

  const handleChangeOrganization = async (organization: Organization) => {
    selectOrganization({ organizationId: organization.id });
    await refetchUserSubscription();
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationJoinRequestsQueryKey({
          orgId: organization.id,
        }),
      }),
      queryClient.invalidateQueries({
        queryKey: computeGetOrganizationCreditsQueryKey({
          organizationId: organization.id,
        }),
      }),
    ]);

    router.push(ABSOLUTE_ROUTES.ROOT);

    toast.success('Team switched successfully');
  };

  return {
    handleInvite,
    handleJoinOrCreateTeam,
    handleSettleRequest,
    selectedOrganization,
    organizations,
    joinRequests,
    isPendingGetOrganizationJoinRequests,
    handleChangeOrganization,
    isPendingSettleRequest,
    handleOpenChange,
  };
};
