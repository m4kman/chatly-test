'use client';

import type { InviteMemberSchemaType } from '@/schemas/teams/invite-member';
import { zodResolver } from '@hookform/resolvers/zod';
import { DialogName } from '@repo/constants/dialogs';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useQueryState } from 'nuqs';
import { useCallback, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useShallow } from 'zustand/shallow';
import { useGetOrganizationDetails } from '@/hooks/organization/use-get-organization-details';
import { useTeams } from '@/hooks/teams/use-teams';
import { InviteMemberSchema } from '@/schemas/teams/invite-member';
import { useTeamsUI } from '../common/hooks/use-teams-ui';

export const useInviteMemberModal = () => {
  const { isOpen, setDialogOpen } = useDialogStore(
    useShallow((state) => ({
      isOpen: state.isDialogOpen(DialogName.INVITE_MEMBER_DIALOG),
      setDialogOpen: state.setDialogOpen,
    }))
  );

  const [targetOrgId, setTargetOrgId] = useQueryState(
    SEARCH_PARAM_KEYS.INVITE_ORG_ID
  );

  const { data: organizationDetails } = useGetOrganizationDetails({
    orgId: targetOrgId ?? '',
    enabled: !!targetOrgId,
  });

  const formHook = useForm<InviteMemberSchemaType>({
    resolver: zodResolver(InviteMemberSchema),
    defaultValues: {
      emails: [],
    },
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const {
    handleRemoveChip,
    inputValue,
    setInputValue,
    handleInputChange,
    handlePaste,
    handleKeyDown,
  } = useTeamsUI({
    formHook,
    inputRef,
  });

  const {
    handleCancelInvite,
    handleInvite,
    invitations,
    refetchInvitations,
    invitationToken,
    isPendingGetInvitationToken,
    isPendingSendInvitation,
  } = useTeams({
    orgId: targetOrgId ?? '',
    formHook,
    inputValue,
    setInputValue,
    isInvitationTokenFetchEnabled: true,
  });

  const handleClose = useCallback(() => {
    setDialogOpen(DialogName.INVITE_MEMBER_DIALOG, false);
    formHook.reset();
    setInputValue('');
    setTargetOrgId(null);
  }, [setDialogOpen, formHook, setInputValue, setTargetOrgId]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        handleClose();
      } else {
        setDialogOpen(DialogName.INVITE_MEMBER_DIALOG, true);
      }
    },
    [handleClose, setDialogOpen]
  );

  const canInviteMoreMembers = useMemo(() => {
    return (
      (organizationDetails?.data?.seats ?? 0) -
        (organizationDetails?.data?.total_members ?? 0) >
      0
    );
  }, [organizationDetails]);

  return {
    isOpen,
    formHook,
    inputValue,
    inputRef,
    handleInputChange,
    handleKeyDown,
    handlePaste,
    handleRemoveChip,
    handleFormSubmit: handleInvite,
    handleClose,
    handleOpenChange,
    targetOrgId,
    invitationToken,
    isPendingGetInvitationToken,
    invitations,
    refetchInvitations,
    handleCancelInvite,
    isPendingSendInvitation,
    organizationDetails,
    canInviteMoreMembers,
  };
};
