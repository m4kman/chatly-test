import type { StripePrice } from '@repo/types/subscription';
import type { Dispatch, FC, SetStateAction } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { Button } from '@repo/ui/button';
import {
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { Navigate } from '@/components/navigate';
import { useOrganizationContext } from '@/contexts/organization-context';
import { ChangePlanLater } from '@/features/subscription-popup/subscription/subscription-modals/common/change-plan-later';
import { useChangePlanTo } from '@/hooks/payment/subscription';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

import { useUserStoreContext } from '@/stores/user-store';
import { SWITCH_TABS } from '../upgrade-plan-modal.utils';

interface SwitchLaterProps {
  moveToTab: Dispatch<SetStateAction<string>>;
  changeToPlan: StripePrice;
  needsMemberRemoval: boolean;
}

export const SwitchLater: FC<SwitchLaterProps> = ({
  moveToTab,
  changeToPlan,
  needsMemberRemoval,
}) => {
  const { mutateAsync: changePlanTo, isPending: isChangePlanToLoading } =
    useChangePlanTo();
  const userSubscription = useUserStoreContext((state) => state.subscription);
  const { selectedOrganization } = useOrganizationContext();
  const changeFromPlan = userSubscription?.stripe?.StripePrice;
  const { stripeExpiresIn } = useUserSubscriptionInfo();

  const backBtnHandler = () => moveToTab(SWITCH_TABS.OPTIONS);
  const confirmHandler = async () => {
    try {
      if (needsMemberRemoval) {
        moveToTab(SWITCH_TABS.REMOVE_MEMBERS);
        return;
      }

      await changePlanTo({
        orgId: selectedOrganization?.id ?? '',
        priceId: changeToPlan.stripePriceId,
      });
      moveToTab(SWITCH_TABS.SUCCESS);
    } catch {
      moveToTab(SWITCH_TABS.ERROR);
    }
  };

  if (!changeFromPlan) {
    return <Navigate href={ABSOLUTE_ROUTES.SUBSCRIPTION} />;
  }

  return (
    <DialogContent className="max-w-[460px]">
      <DialogHeader className="p-0">
        <DialogTitle>Switch Plan</DialogTitle>
        <DialogCloseButton />{' '}
      </DialogHeader>
      <div className="flex flex-col gap-6">
        <div className="mb-2 flex flex-col gap-6">
          <ChangePlanLater
            changeFromPlan={changeFromPlan}
            changeToPlan={changeToPlan}
            formattedBillingCycleEndDate={stripeExpiresIn}
          />
        </div>
        <DialogFooter className="gap-2 px-0 pb-0">
          <Button
            className="w-[98px]"
            shape="pill"
            variant="outline"
            onClick={backBtnHandler}
          >
            Back
          </Button>
          <Button
            className="w-[98px]"
            shape="pill"
            onClick={confirmHandler}
            disabled={isChangePlanToLoading}
          >
            Confirm
          </Button>
        </DialogFooter>
      </div>
    </DialogContent>
  );
};
