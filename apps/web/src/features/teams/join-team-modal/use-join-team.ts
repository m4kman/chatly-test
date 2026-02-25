'use client';

import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useCallback } from 'react';
import { useShallow } from 'zustand/shallow';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useCancelInvitation } from '@/hooks/organization/use-cancel-invitation';
import { useGetUserJoinRequests } from '@/hooks/organization/use-get-user-join-requests';
import { useJoinOrganization } from '@/hooks/organization/use-join-organization';
import { useRecommendedOrganizations } from '@/hooks/organization/use-recommended-organizations';

export const useJoinTeam = () => {
  const { canCreateMoreOrganizations } = useOrganizationContext();
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.JOIN_TEAM_DIALOG),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const { mutate: joinOrganization, isPending: isPendingJoinOrganization } =
    useJoinOrganization();

  const { data: userJoinRequests } = useGetUserJoinRequests({
    enabled: isOpen,
  });

  const {
    data: recommendedOrganizations,
    isPending: isPendingGetRecommendedOrganizations,
  } = useRecommendedOrganizations({ enabled: isOpen });

  const { mutate: cancelJoinRequest, isPending: isPendingCancelJoinRequest } =
    useCancelInvitation();

  const handleClose = useCallback(() => {
    setDialogOpen(DialogName.JOIN_TEAM_DIALOG, false);
  }, [setDialogOpen]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        handleClose();
      } else {
        setDialogOpen(DialogName.JOIN_TEAM_DIALOG, true);
      }
    },
    [handleClose, setDialogOpen]
  );

  const handleJoinTeam = useCallback(
    (orgId: string) => {
      joinOrganization({ orgId });
    },
    [joinOrganization]
  );

  const handleCancelRequest = useCallback(
    (invitationId: number, orgId: string) => {
      cancelJoinRequest({
        invitationId,
        orgId,
      });
    },
    [cancelJoinRequest]
  );

  const handleCreateTeam = useCallback(() => {
    handleClose();
    setDialogOpen(DialogName.CREATE_TEAM_DIALOG, true);
  }, [handleClose, setDialogOpen]);

  return {
    isOpen,
    handleClose,
    handleOpenChange,
    handleJoinTeam,
    handleCancelRequest,
    handleCreateTeam,
    recommendedOrganizations,
    isPendingGetRecommendedOrganizations,
    isPendingJoinOrganization,
    userJoinRequests,
    isPendingCancelJoinRequest,
    canCreateMoreOrganizations,
  };
};
