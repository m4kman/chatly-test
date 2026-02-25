'use client';

import type { FC } from 'react';

import type { Organization } from '@/schemas/organization-schema';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { InviteIcon } from '@repo/icons/invite-icon';
import { SettingsIcon } from '@repo/icons/settings';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';
import { WithTooltip } from '@repo/ui/tooltip';
import { useCallback, useMemo } from 'react';
import { ORGANIZATION_ROLE } from '@/constants/organization-constants';

interface TeamItemProps {
  org: Organization;
  onInvite: (orgId: string) => void;
}

export const TeamItem: FC<TeamItemProps> = ({ org, onInvite }) => {
  const initial = org.name.charAt(0).toUpperCase();

  const tooltipContent = useMemo(() => {
    switch (true) {
      case org.role === ORGANIZATION_ROLE.MEMBER:
        return 'Only Team Owners or Admins can add new members.';
      default:
        return '';
    }
  }, [org.role]);

  const handleAvatarClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    window.open(ABSOLUTE_ROUTES.TEAM_SETTINGS, '_blank');
  }, []);

  return (
    <>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          className="relative size-8 shrink-0 rounded-full"
          onClick={handleAvatarClick}
        >
          <Avatar className="size-8 shrink-0 rounded-full">
            {org.url?.thumbnail ? (
              <AvatarImage src={org.url.thumbnail[0]} alt={org.name} />
            ) : null}
            <AvatarFallback className="bg-surface-variant text-label-sm font-semibold text-primary">
              {initial}
            </AvatarFallback>
          </Avatar>
          <div className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-fill-active opacity-0 transition-opacity group-hover/avatar:opacity-100">
            <SettingsIcon className="size-4" />
          </div>
        </button>

        <div className="flex min-w-0 flex-col">
          <span className="truncate text-label-md text-primary">
            {org.name}
          </span>
          <span className="truncate text-label-sm text-tertiary">
            {org.role}
          </span>
        </div>
      </div>

      <WithTooltip
        content={tooltipContent}
        tooltipContentProps={{
          className: `${org.role !== ORGANIZATION_ROLE.MEMBER ? 'hidden' : ''}`,
        }}
      >
        <Button
          variant="outline"
          size="xs"
          shape="pill"
          onClick={(e) => {
            e.stopPropagation();
            onInvite(org.id);
          }}
          disabled={org.role === ORGANIZATION_ROLE.MEMBER}
        >
          <InviteIcon />
          Invite
        </Button>
      </WithTooltip>
    </>
  );
};
