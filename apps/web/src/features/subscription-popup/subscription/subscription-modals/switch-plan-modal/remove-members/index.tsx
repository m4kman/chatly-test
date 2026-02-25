import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { Dispatch, FC, SetStateAction } from 'react';

import { InfoIcon } from '@repo/icons/info';
import { Avatar, AvatarFallback } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import {
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@repo/ui/table';

import { Spinner } from '@/components/spinner';
import { useIsOnlyMobile } from '@/hooks/media-query';
import { useRemoveMembers } from './use-remove-members';

interface RemoveMembersProps {
  changeToPlan: SubscriptionPlanItemType;
  moveToTab: Dispatch<SetStateAction<string>>;
  closeHandler: () => void;
}

export const RemoveMembers: FC<RemoveMembersProps> = ({
  changeToPlan,
  moveToTab,
  closeHandler,
}) => {
  const {
    removableMembers,
    isLoadingMembers,
    markedForRemoval,
    toggleMemberRemoval,
    requiredRemovals,
    canProceed,
    handleProceed,
    isRemoving,
    availableSeats,
    isSwitchPlanPending,
    totalMembers,
    currentUser,
  } = useRemoveMembers({ changeToPlan, moveToTab });

  const isOnlyMobile = useIsOnlyMobile();

  return (
    <DialogContent className="top-auto right-0 bottom-0 left-0 flex h-[85dvh] w-full max-w-[730px] translate-x-0 translate-y-0 flex-col justify-between gap-6 overflow-y-auto rounded-t-3xl rounded-b-none border-none p-6 px-4 py-6 shadow-lg ring-0 outline-none tablet:top-1/2 tablet:right-auto tablet:bottom-auto tablet:left-1/2 tablet:h-auto tablet:max-w-[730px] tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:overflow-clip tablet:rounded-3xl tablet:p-6">
      <div className="flex flex-col justify-between gap-6">
        <DialogHeader className="flex flex-row items-start justify-between p-0">
          <div className="flex flex-col gap-1">
            <DialogTitle className="text-heading-sm font-semibold text-wrap text-primary">
              Your team has {totalMembers} members
            </DialogTitle>
            <DialogDescription className="text-body-sm text-secondary">
              Your new plan supports {availableSeats}{' '}
              {availableSeats === 1 ? 'seat' : 'seats'}. Please remove{' '}
              {requiredRemovals} {requiredRemovals === 1 ? 'member' : 'members'}{' '}
              to continue with the plan change.
            </DialogDescription>
          </div>
          <DialogCloseButton className="size-8 p-0" />
        </DialogHeader>

        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex gap-1 text-body-sm text-secondary">
              <InfoIcon className="size-4" />
              <p>
                Removing these members will revoke their access after you
                downgrade.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {isLoadingMembers ? (
                <div className="grid place-items-center py-8">
                  <Spinner className="size-5" />
                </div>
              ) : (
                <div className="scrollbar-minimal max-h-[340px] overflow-y-auto rounded-xl border border-secondary">
                  <Table>
                    <TableHeader className="bg-surface text-tertiary">
                      <TableRow>
                        <TableHead>Member</TableHead>
                        <TableHead className="max-w-[40px]">Role</TableHead>
                        <TableHead className="hidden tablet:flex tablet:items-center">
                          Email
                        </TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {removableMembers?.map((member) => {
                        const isMarked = markedForRemoval.has(
                          member.extern_user_id
                        );
                        const initial = (
                          member.username?.[0] ??
                          member.email?.[0] ??
                          '?'
                        ).toUpperCase();

                        return (
                          <TableRow
                            key={member.extern_user_id}
                            className={cn({
                              'bg-surface-critical hover:bg-surface-critical':
                                isMarked,
                            })}
                          >
                            <TableCell className="max-w-[124px] tablet:max-w-fit">
                              <div className="flex min-w-0 items-center gap-3">
                                <Avatar className="size-8 rounded-full border border-primary">
                                  <AvatarFallback className="bg-surface text-label-sm font-semibold text-primary">
                                    {initial}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex min-w-0 flex-col">
                                  <span
                                    className={cn('truncate text-label-sm', {
                                      'text-critical': isMarked,
                                      'text-secondary': !isMarked,
                                    })}
                                  >
                                    {member.username}
                                  </span>
                                  {member.email && isOnlyMobile && (
                                    <span className="truncate text-label-xs text-tertiary">
                                      {member.email}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="truncate text-label-sm font-medium capitalize">
                              {member.role}
                            </TableCell>
                            <TableCell className="hidden text-label-sm font-normal text-secondary tablet:table-cell">
                              {member.email}
                            </TableCell>
                            <TableCell className="flex justify-end text-right tablet:justify-center">
                              {member.extern_user_id !== currentUser?.id && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  shape="pill"
                                  onClick={() =>
                                    toggleMemberRemoval(member.extern_user_id)
                                  }
                                  className={cn('shrink-0', {
                                    'text-critical': !isMarked,
                                    'text-secondary': isMarked,
                                  })}
                                >
                                  {isMarked ? 'Undo' : 'Remove'}
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}

              <p className="hidden text-label-xs text-tertiary tablet:block">
                * Removed members can be re-invited anytime.
              </p>
            </div>
          </div>

          <p className="hidden text-body-sm text-tertiary tablet:block">
            At the end of your billing cycle, your subscription plan will
            automatically renew and update to your new plan.
          </p>
        </div>
      </div>

      <DialogFooter className="gap-2 px-0 pb-0">
        <Button
          onClick={closeHandler}
          variant="outline"
          className="w-[102px]"
          shape="pill"
          disabled={isSwitchPlanPending || isRemoving}
        >
          Cancel
        </Button>
        <Button
          className="w-[119px]"
          shape="pill"
          onClick={handleProceed}
          disabled={!canProceed || isRemoving || isSwitchPlanPending}
        >
          {isSwitchPlanPending || isRemoving ? (
            <Spinner className="size-4" />
          ) : (
            'Proceed'
          )}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
};
