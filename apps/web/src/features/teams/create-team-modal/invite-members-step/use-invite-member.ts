import type { UseFormReturn } from 'react-hook-form';
import type { CreateTeamStep } from '../create-team-dialog.types';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';
import type { InviteMemberSchemaType } from '@/schemas/teams/invite-member';
import { useTheme } from 'next-themes';
import { useRef } from 'react';
import { useFormState, useWatch } from 'react-hook-form';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useTeams } from '@/hooks/teams/use-teams';
import { CreateTeamKeys } from '@/schemas/teams/create-team';
import { useTeamsUI } from '../../common/hooks/use-teams-ui';
import { CREATE_TEAM_STEPS } from '../teams.constants';

type SharedFormHook = UseFormReturn<
  CreateTeamSchemaType | InviteMemberSchemaType
>;

interface UseInviteMemberProps {
  formHook: UseFormReturn<CreateTeamSchemaType>;
  currentStep: CreateTeamStep;
}

export const useInviteMember = ({
  formHook,
  currentStep,
}: UseInviteMemberProps) => {
  const { data: organizations, isPending: isPendingGetOrganizations } =
    useOrganizationContext();
  const newlyCreatedOrganization = organizations?.data?.[0];

  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === 'dark';

  const { errors } = useFormState(formHook);
  const emails =
    useWatch({ control: formHook.control, name: CreateTeamKeys.EMAILS }) ?? [];
  const teamName = useWatch({
    control: formHook.control,
    name: CreateTeamKeys.NAME,
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const {
    handleRemoveChip,
    inputValue,
    setInputValue,
    handleInputChange,
    handleKeyDown,
    handlePaste,
  } = useTeamsUI({
    formHook: formHook as SharedFormHook,
    inputRef,
  });

  const {
    handleCancelInvite,
    handleInvite,
    invitations,
    invitationToken,
    isPendingGetInvitationToken,
  } = useTeams({
    orgId: newlyCreatedOrganization?.id ?? '',
    formHook: formHook as SharedFormHook,
    inputValue,
    setInputValue,
    isInvitationTokenFetchEnabled: currentStep === CREATE_TEAM_STEPS.INVITE,
  });

  const totalCount = emails.length + (inputValue.trim() ? 1 : 0);
  return {
    handleInvite,
    handleCancelInvite,
    handleKeyDown,
    handleInputChange,
    handlePaste,
    handleRemoveChip,
    inputValue,
    inputRef,
    newlyCreatedOrganization,
    invitations,
    isPendingGetOrganizations,
    invitationToken,
    isPendingGetInvitationToken,
    isDarkMode,
    errors,
    teamName,
    totalCount,
    emails,
  };
};
