'use client';

import type { FC } from 'react';

import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { LinkIcon } from '@repo/icons/link-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useCopyToClipboard } from 'usehooks-ts';
import { Spinner } from '@/components/spinner';

interface CopyInviteLinkProps {
  inviteLink: string;
  isLoading: boolean;
}

export const CopyInviteLink: FC<CopyInviteLinkProps> = ({
  inviteLink,
  isLoading,
}) => {
  const [copied, copy] = useCopyToClipboard();

  const inviteLinkWithToken = `${clientEnv.NEXT_PUBLIC_APP_URL}${ABSOLUTE_ROUTES.ACCEPT_INVITE}/${inviteLink}`;

  return (
    <div className="flex w-full items-center rounded-xl border border-secondary py-1.5 pr-1 pl-4">
      <p className="min-w-0 flex-1 truncate text-label-md text-primary">
        {inviteLinkWithToken}
      </p>
      <Button
        type="button"
        variant="brand-tonal"
        size="sm"
        className={cn('shrink-0', {
          'ring-2 ring-brand-secondary ring-offset-2 ring-offset-[white] dark:ring-offset-[#171717]':
            copied,
        })}
        onClick={() => copy(inviteLinkWithToken)}
        disabled={isLoading}
      >
        {isLoading ? (
          <Spinner className="size-4" />
        ) : (
          <>
            {copied ? (
              'Link copied!'
            ) : (
              <>
                <LinkIcon /> Copy invite link
              </>
            )}
          </>
        )}
      </Button>
    </div>
  );
};
