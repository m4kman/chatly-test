import type { StripePrice } from '@repo/types/subscription';
import type { FC } from 'react';

import { Divider } from '@/components/divider';
import { removeSuffixFromBillingInterval } from '@/utils/subscription';

interface ChangePlanImmediateProps {
  changeFromPlan?: StripePrice;
  changeToPlan: StripePrice;
  oldPlanRemainingPrice: number;
  amountDue: number;
}

export const ChangePlanImmediate: FC<ChangePlanImmediateProps> = ({
  changeFromPlan,
  changeToPlan,
  oldPlanRemainingPrice,
  amountDue,
}) => {
  return (
    <>
      <p className="text-body-sm text-secondary">
        Your current subscription’s remaining time and credits will be transfer
        towards your the new plan.
      </p>
      <div className="flex w-full flex-col gap-3 rounded-[14px] bg-surface-secondary-variant p-3">
        <div className="flex items-center justify-between">
          <span className="text-label-md text-tertiary">
            From{' '}
            <span className="font-medium text-primary capitalize">
              {changeFromPlan?.StripeProduct?.name}{' '}
              {changeFromPlan?.billingInterval}
            </span>
          </span>
          <span className="text-label-md font-medium text-success">
            +${oldPlanRemainingPrice.toFixed(2)}
          </span>
        </div>
        <Divider className="border-tertiary" />
        <div className="flex items-center justify-between">
          <span className="text-label-md text-tertiary">
            To{' '}
            <span className="font-medium text-primary capitalize">
              {changeToPlan?.StripeProduct?.name} {changeToPlan.billingInterval}
            </span>
          </span>
          <span className="text-label-md font-medium text-critical">
            -${changeToPlan.price}/
            {removeSuffixFromBillingInterval(changeToPlan.billingInterval)}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-sm text-tertiary">
            <span>Subtotal</span>
            <span className="font-medium text-primary">
              -${amountDue.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm text-tertiary">
            <span>Tax amount</span>
            <span className="font-medium text-primary">$0.00</span>
          </div>
        </div>
        <Divider className="border-secondary" />
        <div className="flex items-center justify-between text-label-md font-medium text-primary">
          <span>Total due amount</span>
          <span>${amountDue.toFixed(2)}</span>
        </div>
      </div>
    </>
  );
};
