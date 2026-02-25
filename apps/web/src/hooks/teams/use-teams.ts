import type { Dispatch, SetStateAction } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { OrganizationInvitation } from '@/schemas/organization-schema';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';
import type { InviteMemberSchemaType } from '@/schemas/teams/invite-member';
import { useCallback } from 'react';
import { z } from 'zod';
import { toast } from '@/components/toast';
import { ORGANIZATION_ROLE } from '@/constants/organization-constants';
import { CreateTeamKeys } from '@/schemas/teams/create-team';
import { useCancelInvitation } from '../organization/use-cancel-invitation';
import { useGetInvitationToken } from '../organization/use-get-invitation-token';
import { useGetOrganizationInvitations } from '../organization/use-get-organization-invitations';
import { useSendInvitation } from '../organization/use-send-invitation';

interface UseTeamsProps {
  orgId: string;
  formHook: UseFormReturn<CreateTeamSchemaType | InviteMemberSchemaType>;
  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;
  isInvitationTokenFetchEnabled?: boolean;
}

const EMAIL_SCHEMA = z.email();

export const useTeams = ({
  orgId,
  formHook,
  inputValue,
  setInputValue,
  isInvitationTokenFetchEnabled = false,
}: UseTeamsProps) => {
  const { data: invitations, refetch: refetchInvitations } =
    useGetOrganizationInvitations({
      orgId,
      enabled: !!orgId,
    });

  const { mutate: cancelInvitation, isPending: isPendingCancelInvitation } =
    useCancelInvitation();
  const { mutate: sendInvitation, isPending: isPendingSendInvitation } =
    useSendInvitation();

  const { data: invitationToken, isPending: isPendingGetInvitationToken } =
    useGetInvitationToken({
      orgId,
      enabled: !!orgId && isInvitationTokenFetchEnabled,
    });

  const handleCancelInvite = useCallback(
    (member: OrganizationInvitation, orgId: string) => {
      cancelInvitation(
        {
          orgId,
          invitationId: member.id,
        },
        {
          onSuccess: () => {
            refetchInvitations();
          },
        }
      );
    },
    [cancelInvitation, refetchInvitations]
  );

  const handleInvite = useCallback(() => {
    let emails = formHook.getValues(CreateTeamKeys.EMAILS) ?? [];

    if (inputValue.trim()) {
      const remaining = inputValue
        .split(/[,\s]+/)
        .map((e) => e.trim())
        .filter(Boolean);

      const existing = new Set(emails);
      const unique = remaining.filter((e) => !existing.has(e));
      emails = [...emails, ...unique];
      formHook.setValue(CreateTeamKeys.EMAILS, emails);
      setInputValue('');
    }

    if (emails.length === 0) {
      formHook.setError(CreateTeamKeys.EMAILS, {
        message: 'Please enter at least one email address',
      });
      return;
    }

    const invalidEmails = emails.filter(
      (e) => !EMAIL_SCHEMA.safeParse(e).success
    );

    if (invalidEmails.length > 0) {
      formHook.setError(CreateTeamKeys.EMAILS, {
        message: `Invalid email${invalidEmails.length > 1 ? 's' : ''}: ${invalidEmails.join(', ')}`,
      });
      return;
    }

    formHook.clearErrors(CreateTeamKeys.EMAILS);

    const existingEmails = new Set(invitations?.data.map((m) => m.email));
    const newMembers = emails
      .filter((email) => !existingEmails.has(email))
      .map((email) => ({
        email,
        role: ORGANIZATION_ROLE.MEMBER,
      }));

    if (newMembers.length > 0) {
      if (orgId) {
        sendInvitation(
          {
            orgId,
            invites: newMembers,
          },
          {
            onSuccess: () => {
              refetchInvitations();
              toast.success(
                `${newMembers.length} invitations sent successfully`
              );
            },
            onError: () => {
              toast.error('Failed to send invitations');
            },
          }
        );
      }
    }

    formHook.setValue(CreateTeamKeys.EMAILS, []);
  }, [
    formHook,
    inputValue,
    invitations?.data,
    orgId,
    refetchInvitations,
    sendInvitation,
    setInputValue,
  ]);

  return {
    handleCancelInvite,
    handleInvite,
    invitations,
    refetchInvitations,
    isPendingSendInvitation,
    invitationToken,
    isPendingGetInvitationToken,
    isPendingCancelInvitation,
  };
};
