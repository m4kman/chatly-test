'use client';

import type { FC } from 'react';

import type { JoinRequest } from '@/schemas/organization-schema';
import { CheckIcon } from '@repo/icons/check';
import { TeamIcon } from '@repo/icons/team';
import { XIcon } from '@repo/icons/x';
import { Avatar, AvatarFallback } from '@repo/ui/avatar';

import { Button } from '@repo/ui/button';
import { Spinner } from '@/components/spinner';
import { REQUEST_STATUS } from '../../create-team-modal/teams.constants';

interface JoinRequestItemProps {
  request: JoinRequest;
  onSettleRequest: (
    requestId: number,
    status: (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS]
  ) => void;
  isPendingSettleRequest: boolean;
}

export const JoinRequestItem: FC<JoinRequestItemProps> = ({
  request,
  onSettleRequest,
  isPendingSettleRequest,
}) => {
  const initial = request.email?.charAt(0).toUpperCase();

  return (
    <>
      <div className="relative shrink-0">
        <Avatar className="size-8 rounded-full border border-primary">
          <AvatarFallback className="text-label-sm font-medium">
            {initial}
          </AvatarFallback>
        </Avatar>
        <div className="absolute -right-0.5 -bottom-0.5 flex size-[18px] items-center justify-center rounded-full bg-surface-variant">
          <TeamIcon className="size-3 text-tertiary" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-label-sm font-medium text-primary">
          {request.email}
        </span>
        <span className="truncate text-label-sm text-tertiary">
          {request.role}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="icon-outline"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation();
            onSettleRequest(request.id, REQUEST_STATUS.REJECTED);
          }}
          disabled={isPendingSettleRequest}
        >
          {isPendingSettleRequest ? <Spinner /> : <XIcon />}
        </Button>
        <Button
          variant="icon-primary"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation();
            onSettleRequest(request.id, REQUEST_STATUS.ACCEPTED);
          }}
          disabled={isPendingSettleRequest}
        >
          {isPendingSettleRequest ? <Spinner /> : <CheckIcon />}
        </Button>
      </div>
    </>
  );
};
