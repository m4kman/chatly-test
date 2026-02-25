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
import { Spinner } from '@/components/spinner';
import { useOrganizationContext } from '@/contexts/organization-context';
import { ChangePlanImmediate } from '@/features/subscription-popup/subscription/subscription-modals/common/change-plan-immediate';
import {
  useCalculateProration,
  useSwitchPlanImmediately,
} from '@/hooks/payment/subscription';

import { useUserStoreContext } from '@/stores/user-store';
import { SWITCH_TABS } from '../upgrade-plan-modal.utils';

interface SwitchImmediateProps {
  moveToTab: Dispatch<SetStateAction<string>>;
  changeToPlan: StripePrice;
}

export const SwitchImmediate: FC<SwitchImmediateProps> = ({
  moveToTab,
  changeToPlan,
}) => {
  const userSubscription = useUserStoreContext((state) => state.subscription);
  const { selectedOrganization } = useOrganizationContext();
  const changeFromPlan = userSubscription?.stripe?.StripePrice;

  const {
    data: response,
    isLoading: isProrationLoading,
    isError,
  } = useCalculateProration({
    priceId: changeToPlan.stripePriceId,
    orgId: selectedOrganization?.id ?? '',
  });
  const { mutateAsync: switchPlan, isPending: isSwitchPlanPending } =
    useSwitchPlanImmediately();

  const amountDue = isError ? 0 : (response?.result ?? 0);

  const oldPlanRemainingPrice = !isError
    ? (changeToPlan.price ?? 0) - amountDue
    : 0;

  const backBtnHandler = () => moveToTab(SWITCH_TABS.OPTIONS);

  const confirmHandler = async () => {
    try {
      await switchPlan({
        priceId: changeToPlan.stripePriceId,
        orgId: selectedOrganization?.id ?? '',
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
    <DialogContent className="max-w-[94%] p-6 tablet:max-w-[460px]">
      <DialogHeader className="p-0">
        <DialogTitle>Switch Plan</DialogTitle>
        <DialogCloseButton />
      </DialogHeader>
      <div className="flex flex-col gap-6">
        {}
        {isProrationLoading ? (
          <div className="grid place-items-center">
            <Spinner className="size-5" />
          </div>
        ) : isError ? (
          <p className="text-body-sm text-secondary">
            An error occurred while calculating the proration amount. Please try
            again later.
          </p>
        ) : (
          <ChangePlanImmediate
            amountDue={amountDue}
            changeToPlan={changeToPlan}
            changeFromPlan={changeFromPlan}
            oldPlanRemainingPrice={oldPlanRemainingPrice}
          />
        )}
      </div>
      <DialogFooter className="gap-2 px-0 pb-0">
        <Button
          className="w-[98px]"
          variant="outline"
          shape="pill"
          onClick={backBtnHandler}
        >
          Back
        </Button>
        <Button
          className="w-[98px]"
          shape="pill"
          disabled={isSwitchPlanPending}
          onClick={confirmHandler}
        >
          Confirm
        </Button>
      </DialogFooter>
    </DialogContent>
  );
};
