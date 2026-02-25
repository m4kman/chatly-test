import type { PaymentServerResponse } from '@repo/libs/api-clients/payment-client';
import type { StripePrice, Subscription } from '@repo/types/subscription';
import type { Dispatch, FC, SetStateAction } from 'react';
import { Button } from '@repo/ui/button';
import {
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { RadioGroup, RadioGroupItem } from '@repo/ui/radio-group';

import { Spinner } from '@/components/spinner';
import { SWITCH_OPTIONS } from '../upgrade-plan-modal.utils';
import { useChooseTimeFrame } from './use-choose-timeframe';

interface ChooseTimeFrameProps {
  moveToTab: Dispatch<SetStateAction<string>>;
  selectedTimeFrame: string;
  setSelectedTimeFrame: Dispatch<SetStateAction<string>>;
  closeHandler: () => void;
  wishPlan: StripePrice;
  currentSubscription: Subscription | null;
  prorationResponse: PaymentServerResponse<number> | undefined;
  isProrationLoading: boolean;
  isProrationError: boolean;
}

export const ChooseTimeFrame: FC<ChooseTimeFrameProps> = ({
  moveToTab,
  selectedTimeFrame,
  setSelectedTimeFrame,
  closeHandler,
  wishPlan,
  currentSubscription,
  prorationResponse,
  isProrationLoading,
  isProrationError,
}) => {
  const { nextHandler, disableImmediateAllocation } = useChooseTimeFrame({
    wishPlan,
    moveToTab,
    selectedTimeFrame,
    setSelectedTimeFrame,
    currentSubscription,
    prorationResponse,
  });

  return (
    <DialogContent className="max-w-[94%] p-6 tablet:max-w-[460px]">
      <DialogHeader className="p-0">
        <DialogTitle>Switch Plan</DialogTitle>
        <DialogCloseButton className="size-8 p-0" />
      </DialogHeader>
      {isProrationLoading ? (
        <div className="grid place-items-center">
          <Spinner className="size-5" />
        </div>
      ) : isProrationError ? (
        <p className="text-body-sm text-secondary">
          An error occurred while calculating the proration amount. Please try
          again later.
        </p>
      ) : (
        <div className="mb-4 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-label-lg font-medium text-primary">
              Choose your timeframe
            </h3>
            <p className="text-body-sm text-secondary">
              Switching plan immediately transfers your remaining time and
              credits to the new one.
            </p>
          </div>
          <RadioGroup
            value={selectedTimeFrame}
            onValueChange={setSelectedTimeFrame}
            className="gap-3"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem
                value={SWITCH_OPTIONS.IMMEDIATE}
                id={SWITCH_OPTIONS.IMMEDIATE}
                disabled={
                  disableImmediateAllocation ||
                  (prorationResponse?.result ?? 0) < 0
                }
                size="sm"
                className="peer"
              />
              <label
                htmlFor={SWITCH_OPTIONS.IMMEDIATE}
                className="text-body-sm text-primary peer-disabled:text-disabled"
              >
                Swap immediately with allocation
              </label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem
                value={SWITCH_OPTIONS.LATER}
                id={SWITCH_OPTIONS.LATER}
                size="sm"
              />
              <label
                htmlFor={SWITCH_OPTIONS.LATER}
                className="text-body-sm text-primary"
              >
                Swap at the end of subscription period
              </label>
            </div>
          </RadioGroup>
        </div>
      )}

      <DialogFooter className="gap-2 px-0 pb-0">
        <Button
          onClick={closeHandler}
          variant="outline"
          className="w-[102px]"
          shape="pill"
        >
          Cancel
        </Button>
        <Button className="w-[119px]" shape="pill" onClick={nextHandler}>
          Continue
        </Button>
      </DialogFooter>
    </DialogContent>
  );
};
