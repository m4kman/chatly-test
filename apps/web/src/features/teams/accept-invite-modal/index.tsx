'use client';

import type { FC } from 'react';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Dialog, DialogClose, DialogContent } from '@repo/ui/dialog';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { InviteActions } from './invite-actions';
import { InviteHeader } from './invite-header';
import { SignedInInfo } from './signed-in-info';
import { useAcceptInviteModal } from './use-accept-invite';

interface AcceptInviteModalProps {
  token: string;
}

export const AcceptInviteModal: FC<AcceptInviteModalProps> = ({ token }) => {
  const {
    teamName,
    teamThumbnail,
    isLoading,
    isPendingJoinOrganization,
    user,
    handleAccept,
    handleDecline,
    handleSwitchAccount,
    isPendingCancelInvitation,
  } = useAcceptInviteModal(token);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-secondary border-t-brand" />
      </div>
    );
  }

  return (
    <Dialog open onOpenChange={(open) => !open && handleDecline()}>
      <DialogContent
        className="flex max-w-[540px] flex-col items-center gap-8 rounded-[20px] border-none bg-primary p-0 shadow-lg"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title={`Join ${teamName}`}
          description={`You have been invited to join the team ${teamName}`}
        />

        <div className="flex w-full justify-end px-6 pt-6">
          <DialogClose asChild>
            <Button variant="icon-ghost" size="icon-sm">
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </div>

        <div className="flex w-full flex-col items-center gap-8 px-10 pb-[30px]">
          <InviteHeader teamName={teamName} teamThumbnail={teamThumbnail} />

          <InviteActions
            teamName={teamName}
            isPendingJoinOrganization={isPendingJoinOrganization}
            onAccept={handleAccept}
            onDecline={handleDecline}
            isPendingCancelInvitation={isPendingCancelInvitation}
          />

          <SignedInInfo user={user} onSwitchAccount={handleSwitchAccount} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
