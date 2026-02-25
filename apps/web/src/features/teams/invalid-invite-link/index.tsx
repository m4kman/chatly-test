'use client';

import type { FC } from 'react';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';

import { ChatlyLogo } from '@repo/icons/chatly-icon';
import { MessageCircleIcon } from '@repo/icons/message-circle';

import { Button } from '@repo/ui/button';
import { Dialog, DialogContent } from '@repo/ui/dialog';
import Link from 'next/link';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { useInvalidInviteLinkDialog } from './use-invalid-invite-link-dialog';

interface InvalidInviteLinkProps {
  attemptId?: string;
}

export const InvalidInviteLinkDialog: FC<InvalidInviteLinkProps> = ({
  attemptId,
}) => {
  const { isOpen, handleOpenChange } = useInvalidInviteLinkDialog();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="top-auto right-0 bottom-0 left-0 flex w-full max-w-[445px] translate-x-0 translate-y-0 flex-col gap-8 overflow-y-auto rounded-3xl rounded-t-3xl rounded-b-none border-none bg-surface-variant p-6 px-4 py-6 shadow-lg ring-0 outline-none tablet:top-1/2 tablet:right-auto tablet:bottom-auto tablet:left-1/2 tablet:h-auto tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:overflow-clip tablet:rounded-3xl tablet:p-6"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Invalid invite link"
          description="The invite link is invalid or expired"
        />

        <div className="flex flex-col gap-4">
          <>
            <div className="py-4">
              <ChatlyLogo className="h-6 text-primary" />
            </div>

            <p className="text-label-md text-primary">404 Error</p>

            <h1 className="text-heading-lg font-semibold text-primary">
              The link is invalid or expired.
            </h1>
          </>
          <div className="flex flex-col gap-4">
            <p className="text-label-md font-medium text-tertiary">
              Sorry, the link may be broken or expired. Please request a new
              one.
            </p>

            <div className="flex flex-col gap-2">
              <p className="text-label-md font-medium text-tertiary">
                If you think this is an error
              </p>
              <div>
                <Button variant="outline" size="sm" asChild className="w-fit">
                  <Link href={ABSOLUTE_ROUTES.SUPPORT}>
                    <MessageCircleIcon />
                    Chat with support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Button
            variant="brand"
            size="lg"
            className="w-full rounded-[12px] bg-[radial-gradient(261.02%_63.36%_at_50%_50%,var(--p-color-bg-fill-brand)_30.29%,var(--p-color-bg-fill-brand)_63.46%,var(--p-color-bg-fill-brand-active)_100%)] shadow-[0_12px_24px_0_rgba(0,136,255,0.15),0_6px_12px_0_rgba(0,136,255,0.15),inset_0_-4px_0_0_#003087]"
            asChild
          >
            <Link href={ABSOLUTE_ROUTES.ROOT}>Go back home</Link>
          </Button>

          {attemptId && (
            <p className="flex h-[30px] items-center text-center text-label-xs text-tertiary">
              Attempt ID: {attemptId}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
