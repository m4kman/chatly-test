'use client';

import type { FC } from 'react';
import { ArrowRight } from '@repo/icons/arrow-right';
import { PlusIcon } from '@repo/icons/plus';
import { Button } from '@repo/ui/button';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { WithTooltip } from '@repo/ui/tooltip';
import { Spinner } from '@/components/spinner';
import { TeamCard } from './team-card';
import { useJoinTeam } from './use-join-team';

export const JoinTeamModal: FC = () => {
  const {
    isOpen,
    handleClose,
    handleOpenChange,
    handleJoinTeam,
    handleCancelRequest,
    handleCreateTeam,
    recommendedOrganizations,
    isPendingJoinOrganization,
    userJoinRequests,
    isPendingCancelJoinRequest,
    isPendingGetRecommendedOrganizations,
    canCreateMoreOrganizations,
  } = useJoinTeam();

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="top-auto right-0 bottom-0 left-0 flex h-[85dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-6 overflow-y-auto rounded-t-3xl rounded-b-none border-none bg-surface-variant px-4 py-6 shadow-lg ring-0 outline-none tablet:top-1/2 tablet:right-auto tablet:bottom-auto tablet:left-1/2 tablet:h-auto tablet:max-w-[556px] tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:overflow-clip tablet:rounded-3xl tablet:p-6"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <DialogHeader className="p-0">
                <DialogTitle className="text-heading-xs font-semibold text-primary desktop-sm:text-heading-md">
                  Join a team
                </DialogTitle>
                <DialogCloseButton className="[&>svg]:stroke-[1.5px]" />
              </DialogHeader>

              <DialogDescription className="text-body-sm text-tertiary">
                Some people from your organisation are already using Imagine
                Art. Join a workspace to start collaborating.
              </DialogDescription>
            </div>

            <div className="scrollbar-minimal flex max-h-[250px] flex-col gap-4 overflow-y-auto">
              {isPendingGetRecommendedOrganizations ? (
                <div className="flex items-center justify-center overflow-hidden">
                  <Spinner />
                </div>
              ) : (
                recommendedOrganizations?.data.map((team, index) => {
                  const requestedOrganization = userJoinRequests?.data?.find(
                    (request) => request.org_id === team.id
                  );
                  return (
                    <TeamCard
                      key={team.id}
                      team={team}
                      index={index}
                      onJoin={handleJoinTeam}
                      onCancelRequest={(invitationId) =>
                        handleCancelRequest(invitationId, team.id)
                      }
                      isRequested={!!requestedOrganization}
                      invitationId={requestedOrganization?.id}
                      isPendingJoinOrganization={isPendingJoinOrganization}
                      isPendingCancelJoinRequest={isPendingCancelJoinRequest}
                    />
                  );
                })
              )}
            </div>

            <WithTooltip
              content={'Max teams created'}
              tooltipContentProps={{
                className: `${canCreateMoreOrganizations ? 'hidden' : ''}`,
              }}
            >
              <Button
                type="button"
                variant="outline"
                size="md"
                className="w-fit"
                disabled={!canCreateMoreOrganizations}
                onClick={handleCreateTeam}
              >
                <PlusIcon />
                Create a new team
              </Button>
            </WithTooltip>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleClose}
            >
              Done
              <ArrowRight />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
