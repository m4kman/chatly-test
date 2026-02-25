'use client';

import type { FC } from 'react';

import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { CopyInviteLink } from '../common/copy-invite-link';
import { InvitedMembers } from '../common/invited-members';
import { EmailInviteForm } from './email-invite-form';
import { OrgInfoCard } from './org-info-card';
import { useInviteMemberModal } from './use-invite-member-modal';

export const InviteMemberModal: FC = () => {
  const {
    isOpen,
    formHook,
    inputValue,
    inputRef,
    handleInputChange,
    handleKeyDown,
    handlePaste,
    handleRemoveChip,
    handleFormSubmit,
    handleOpenChange,
    targetOrgId,
    invitationToken,
    isPendingGetInvitationToken,
    invitations,
    handleCancelInvite,
    isPendingSendInvitation,
    organizationDetails,
    canInviteMoreMembers,
  } = useInviteMemberModal();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="top-auto right-0 bottom-0 left-0 flex w-full max-w-none translate-x-0 translate-y-0 flex-col gap-6 overflow-y-auto rounded-t-3xl rounded-b-none border-none bg-surface-variant px-4 py-6 shadow-lg ring-0 outline-none tablet:top-1/2 tablet:right-auto tablet:bottom-auto tablet:left-1/2 tablet:max-h-[578px] tablet:max-w-[556px] tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:overflow-clip tablet:rounded-3xl tablet:p-6"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-1">
          <DialogHeader className="p-0">
            <DialogTitle className="text-heading-xs font-semibold text-primary desktop-sm:text-heading-md">
              Invite member
            </DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogDescription className="text-body-sm text-tertiary">
            Add members to your team
          </DialogDescription>
        </div>

        <div className="scrollbar-minimal flex flex-col overflow-y-auto">
          <OrgInfoCard orgDetails={organizationDetails?.data} />
          <div className="flex flex-col gap-6">
            <EmailInviteForm
              formHook={formHook}
              inputValue={inputValue}
              inputRef={inputRef}
              onInputChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              onRemoveChip={handleRemoveChip}
              onSubmit={handleFormSubmit}
              isPendingSendInvitation={isPendingSendInvitation}
              canInviteMoreMembers={canInviteMoreMembers}
            />
            <InvitedMembers
              invitedMembers={invitations?.data ?? []}
              onCancel={(member) =>
                handleCancelInvite(member, targetOrgId ?? '')
              }
            />
          </div>
        </div>

        {canInviteMoreMembers && (
          <CopyInviteLink
            inviteLink={invitationToken?.data ?? ''}
            isLoading={isPendingGetInvitationToken}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
