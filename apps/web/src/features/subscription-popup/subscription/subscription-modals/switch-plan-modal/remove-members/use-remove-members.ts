import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { Dispatch, SetStateAction } from 'react';

import { useCallback, useState } from 'react';

import { toast } from '@/components/toast';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useGetOrganizationUsers } from '@/hooks/organization/use-get-organization-users';
import { useRemoveOrganizationUsers } from '@/hooks/organization/use-remove-organization-users';
import { useSwitchPlanImmediately } from '@/hooks/payment/subscription';

import { useUserStoreContext } from '@/stores/user-store';
import { SWITCH_TABS } from '../upgrade-plan-modal.utils';

interface UseRemoveMembersParams {
  changeToPlan: SubscriptionPlanItemType;
  moveToTab: Dispatch<SetStateAction<string>>;
}

export const useRemoveMembers = ({
  changeToPlan,
  moveToTab,
}: UseRemoveMembersParams) => {
  const { selectedOrganization } = useOrganizationContext();
  const currentUser = useUserStoreContext((state) => state.user);

  const orgId = selectedOrganization?.id;

  const { data: orgUsersData, isLoading: isLoadingMembers } =
    useGetOrganizationUsers({
      orgId,
      enabled: !!orgId,
    });

  const { mutateAsync: switchPlan, isPending: isSwitchPlanPending } =
    useSwitchPlanImmediately();

  const { mutateAsync: removeUsers, isPending: isRemoving } =
    useRemoveOrganizationUsers();

  const [markedForRemoval, setMarkedForRemoval] = useState<Set<string>>(
    () => new Set()
  );

  const totalMembers = selectedOrganization?.total_members ?? 0;
  const availableSeats = changeToPlan.seats;
  const requiredRemovals = Math.max(0, totalMembers - availableSeats);

  const toggleMemberRemoval = useCallback((userId: string) => {
    setMarkedForRemoval((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
  }, []);

  const canProceed =
    markedForRemoval.size >= requiredRemovals && requiredRemovals > 0;

  const handleProceed = async () => {
    if (!orgId || !canProceed) return;

    try {
      await removeUsers({
        orgId,
        userIds: Array.from(markedForRemoval),
      });
      await switchPlan({
        priceId: changeToPlan.stripePriceId,
        orgId: selectedOrganization?.id ?? '',
      });
      moveToTab(SWITCH_TABS.SUCCESS);
    } catch {
      moveToTab(SWITCH_TABS.ERROR);
      toast.error('Failed to remove members. Please try again.');
    }
  };

  return {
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
    removableMembers: orgUsersData?.data,
    currentUser,
  };
};
