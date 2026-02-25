'use client';

import type { FC } from 'react';
import type { Organization } from '@/schemas/organization-schema';
import { ChevronRightIcon } from '@repo/icons/chevron-right';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { getInitials } from '@repo/utils/string';
import { Spinner } from '@/components/spinner';

const AVATAR_COLORS = [
  'bg-warning-40',
  'bg-primary-60',
  'bg-error-40',
  'bg-success-40',
  'bg-info-40',
] as const;

const getAvatarColor = (index: number): string => {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
};

interface TeamCardProps {
  team: Organization;
  index: number;
  onJoin: (teamId: string) => void;
  onCancelRequest?: (invitationId: number) => void;
  isRequested: boolean;
  invitationId?: number;
  isPendingJoinOrganization: boolean;
  isPendingCancelJoinRequest: boolean;
}

export const TeamCard: FC<TeamCardProps> = ({
  team,
  index,
  onJoin,
  isRequested,
  invitationId,
  isPendingJoinOrganization,
  isPendingCancelJoinRequest,
}) => {
  const initials = getInitials(team.name);
  const avatarColor = getAvatarColor(index);

  return (
    <div
      className={cn(
        'group flex w-full items-center justify-between rounded-2xl border-[1.5px] border-primary px-3.5 py-3 transition-colors hover:border-primary-hover hover:bg-fill-tertiary-disabled'
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full text-label-lg font-medium text-inverse-fixed',
            avatarColor
          )}
        >
          {initials.charAt(0)}
        </div>
        <div className="flex flex-col items-start">
          <p className="text-body-md text-primary">{team.name}</p>
          <p className="text-body-sm text-tertiary">
            {team.total_members}{' '}
            {team.total_members === 1 ? 'member' : 'members'}
          </p>
        </div>
      </div>

      {isRequested && invitationId ? (
        <Button variant="secondary-variant" size="md" disabled={true}>
          Requested
        </Button>
      ) : (
        <Button
          variant="secondary-variant"
          size="md"
          className="opacity-0 transition-opacity group-hover:opacity-100"
          onClick={() => onJoin(team.id)}
          disabled={isPendingJoinOrganization || isPendingCancelJoinRequest}
        >
          Join
          {isPendingJoinOrganization ? <Spinner /> : <ChevronRightIcon />}
        </Button>
      )}
    </div>
  );
};
