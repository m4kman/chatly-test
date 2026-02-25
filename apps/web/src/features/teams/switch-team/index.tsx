'use client';

import type { FC } from 'react';

import { PlusIcon } from '@repo/icons/plus';
import { TeamIcon } from '@repo/icons/team';

import { Badge } from '@repo/ui/badge';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import Image from 'next/image';
import { JoinRequestItem } from './join-request-item';
import { SwitchTeamInfoTooltip } from './switch-team-info-tooltip';
import { TeamItem } from './team-item';
import { useSwitchTeam } from './use-switch-team';

export const SwitchTeamDropdown: FC = () => {
  const {
    selectedOrganization,
    organizations,
    handleInvite,
    handleJoinOrCreateTeam,
    handleSettleRequest,
    joinRequests,
    handleChangeOrganization,
    isPendingSettleRequest,
    handleOpenChange,
  } = useSwitchTeam();

  return (
    <div className="relative">
      <DropdownMenu onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger className="flex max-w-31.5 items-center gap-1.5">
          {selectedOrganization?.url?.thumbnail ? (
            <Image
              src={selectedOrganization.url.thumbnail[0]}
              alt={selectedOrganization.name}
              width={16}
              height={16}
              className="rounded-full"
            />
          ) : (
            <TeamIcon className="size-4 min-w-4" />
          )}
          <span className="truncate">{selectedOrganization?.name}</span>
          <DropdownMenuIcon />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          className="z-50 mr-4 flex w-70 flex-col gap-2 rounded-2xl p-2"
        >
          <p className="p-1 text-label-xs font-medium text-tertiary">
            Switch teams
          </p>

          <div className="scrollbar-minimal flex max-h-40 flex-1 flex-col gap-2 overflow-auto">
            {organizations?.data.map((org) => (
              <DropdownMenuItem
                key={org.id}
                className={cn(
                  'group/avatar flex h-auto w-full items-center justify-between gap-3 overflow-clip rounded-xl px-2 py-1.5',
                  {
                    'bg-fill-hover': selectedOrganization?.id === org.id,
                  }
                )}
                onSelect={(e) => {
                  e.preventDefault();
                  handleChangeOrganization(org);
                }}
              >
                <TeamItem org={org} onInvite={handleInvite} />
              </DropdownMenuItem>
            ))}
          </div>

          {joinRequests?.data && joinRequests?.data?.length > 0 && (
            <>
              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuLabel className="px-1 py-1 text-label-xs font-medium text-tertiary">
                New joiners requests
              </DropdownMenuLabel>

              <div className="scrollbar-minimal flex max-h-37.5 flex-1 flex-col gap-2 overflow-auto">
                {joinRequests?.data.map((request) => (
                  <DropdownMenuItem
                    key={request.id}
                    className="flex h-auto w-full items-center gap-2 rounded-xl px-2 py-2"
                    onSelect={(e) => e.preventDefault()}
                  >
                    <JoinRequestItem
                      request={request}
                      onSettleRequest={handleSettleRequest}
                      isPendingSettleRequest={isPendingSettleRequest}
                    />
                  </DropdownMenuItem>
                ))}
              </div>
            </>
          )}

          <DropdownMenuSeparator className="my-0" />

          <DropdownMenuItem
            className="flex h-auto items-center justify-between overflow-clip rounded-xl px-2 py-2"
            onSelect={handleJoinOrCreateTeam}
          >
            <span className="flex items-center gap-1.5 text-label-md font-medium text-brand">
              <PlusIcon className="size-4 stroke-[1.5px]" />
              Join or create team
            </span>
            <Badge variant="brand-on-surface" size="md">
              Free
            </Badge>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SwitchTeamInfoTooltip />
    </div>
  );
};
