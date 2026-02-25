'use client';

import type { TeamsConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type { CreateTeamStep } from '../create-team-dialog.types';
import type { CreateTeamSchemaType } from '@/schemas/teams/create-team';
import { Button } from '@repo/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@repo/ui/form';

import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import { Chip } from '@/components/chip';
import { Spinner } from '@/components/spinner';
import { CreateTeamKeys } from '@/schemas/teams/create-team';
import { CopyInviteLink } from '../../common/copy-invite-link';
import { InvitedMembers } from '../../common/invited-members';
import { useInviteMember } from './use-invite-member';

interface InviteMembersStepProps {
  teamsConfig: TeamsConfig;
  formHook: UseFormReturn<CreateTeamSchemaType>;
  isPendingSendInvitation: boolean;
  currentStep: CreateTeamStep;
}

export const InviteMembersStep: FC<InviteMembersStepProps> = ({
  teamsConfig,
  formHook,
  isPendingSendInvitation,
  currentStep,
}) => {
  const {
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
    teamName,
    errors,
    totalCount,
    emails,
  } = useInviteMember({ formHook, currentStep });

  return (
    <div className="flex h-full flex-1 flex-col gap-4 tablet:flex-row tablet:gap-6">
      <div className="relative hidden h-[414px] w-[370px] shrink-0 overflow-hidden rounded-2xl tablet:block">
        <Image
          src={getCDNUrl(
            teamsConfig.inviteMembers[
              isDarkMode ? 'posterUrlDark' : 'posterUrlLight'
            ]
          )}
          alt="Invite members illustration"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex h-full min-w-0 flex-1 flex-col gap-4">
        <h3 className="text-heading-xs font-semibold text-primary">
          Team Created Successfully
        </h3>
        <p className="text-label-md text-secondary">
          Your team{' '}
          {isPendingGetOrganizations
            ? teamName
            : newlyCreatedOrganization?.name}{' '}
          has been created successfully. Let&apos;s add members to get the full
          potential.
        </p>

        <div className="flex h-full flex-col justify-between">
          <div className="scrollbar-minimal flex max-h-[247px] flex-col gap-3 overflow-y-auto">
            <FormField
              control={formHook.control}
              name={CreateTeamKeys.EMAILS}
              render={({ field }) => (
                <FormItem className="flex flex-col gap-1.5">
                  <FormLabel className="m-0 text-label-sm text-primary">
                    Start adding emails
                  </FormLabel>
                  <div className="flex w-full items-start gap-1.5">
                    <FormControl>
                      <div className="scrollbar-minimal flex max-h-[104px] min-h-8 w-full flex-1 cursor-text flex-wrap items-center gap-1 overflow-y-auto rounded-[10px] bg-fill-tertiary p-1">
                        {emails.map((email, index) => (
                          <Chip.Root
                            // eslint-disable-next-line react/no-array-index-key
                            key={index}
                            className="max-w-full min-w-0"
                            size="sm"
                            crossable
                            error={
                              !!(errors.emails?.message as string)?.includes(
                                email
                              )
                            }
                            onCrossClick={() => handleRemoveChip(index)}
                          >
                            <span className="truncate">{email}</span>
                          </Chip.Root>
                        ))}
                        <input
                          {...field}
                          ref={inputRef}
                          type="text"
                          value={inputValue}
                          onChange={(e) => handleInputChange(e.target.value)}
                          onKeyDown={handleKeyDown}
                          onPaste={handlePaste}
                          placeholder={
                            emails.length === 0
                              ? 'Type emails, comma separated'
                              : ''
                          }
                          className="min-w-[120px] flex-1 border-none bg-transparent px-1 text-label-md text-primary outline-none placeholder:text-tertiary"
                        />
                      </div>
                    </FormControl>
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={handleInvite}
                      disabled={isPendingSendInvitation}
                    >
                      {isPendingSendInvitation ? (
                        <Spinner className="size-4" />
                      ) : (
                        <>Invite{totalCount > 0 && ` (${totalCount})`}</>
                      )}
                    </Button>
                  </div>
                  {errors.emails && (
                    <FormMessage className="mt-1 text-label-xs" />
                  )}
                </FormItem>
              )}
            />

            <InvitedMembers
              invitedMembers={invitations?.data ?? []}
              onCancel={(member) =>
                handleCancelInvite(member, newlyCreatedOrganization?.id ?? '')
              }
            />
          </div>

          <CopyInviteLink
            inviteLink={invitationToken?.data ?? ''}
            isLoading={isPendingGetInvitationToken}
          />
        </div>
      </div>
    </div>
  );
};
