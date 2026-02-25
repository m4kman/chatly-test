import type { StripePrice, Subscription } from '@repo/types/subscription';
import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { Button } from '@repo/ui/button';
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { useChangePlanSuccess } from './use-change-plan-success';

interface ChangePlanSuccessProps {
  closeHandler: () => void;
  currentSubscription: Subscription;
  changeToPlan: StripePrice;
}

export const ChangePlanSuccess: FC<ChangePlanSuccessProps> = ({
  closeHandler,
  currentSubscription,
  changeToPlan,
}) => {
  useChangePlanSuccess({ currentSubscription, changeToPlan });

  return (
    <DialogContent className="w-full max-w-[460px]">
      <DialogHeader className="p-0">
        <DialogTitle>Switch Plan</DialogTitle>
      </DialogHeader>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h4 className="flex items-center gap-2">
            <span className="text-body-md font-medium text-primary">
              Success
            </span>
            <CheckIcon className="size-5 stroke-2 text-success" />
          </h4>
          <p className="text-body-sm text-secondary">
            Your subscription has been successfully updated.
          </p>
        </div>
        <DialogFooter className="px-0 pb-0">
          <Button className="w-full" onClick={closeHandler}>
            Close
          </Button>
        </DialogFooter>
      </div>
    </DialogContent>
  );
};
