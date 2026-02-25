import type { StripePrice } from '@repo/types/subscription';
import type { FC } from 'react';

import { Divider } from '@/components/divider';
import { removeSuffixFromBillingInterval } from '@/utils/subscription';

interface ChangePlanLaterProps {
  changeFromPlan: StripePrice;
  changeToPlan: StripePrice;
  formattedBillingCycleEndDate?: string;
}

export const ChangePlanLater: FC<ChangePlanLaterProps> = ({
  changeFromPlan,
  changeToPlan,
  formattedBillingCycleEndDate,
}) => {
  return (
    <>
      <p className="text-body-sm text-secondary">
        At the end of your billing cycle, your subscription plan will
        automatically renew and update to new plan.
      </p>
      <div className="flex w-full flex-col gap-4 rounded-[14px] bg-surface-secondary-variant p-3">
        <div className="flex items-center justify-between">
          <span className="text-label-md text-tertiary">
            From{' '}
            <span className="font-medium text-primary capitalize">
              {changeFromPlan.StripeProduct?.name}{' '}
              {changeFromPlan?.billingInterval}
            </span>
          </span>
          <span className="text-label-md font-medium text-primary">
            ${changeFromPlan.price}/
            {removeSuffixFromBillingInterval(changeFromPlan.billingInterval)}
          </span>
        </div>
        <Divider className="border-tertiary" />
        <div className="flex items-center justify-between">
          <span className="text-label-md text-tertiary">
            To{' '}
            <span className="font-medium text-primary capitalize">
              {changeToPlan.StripeProduct?.name} {changeToPlan?.billingInterval}
            </span>
          </span>
          <span className="text-label-md font-medium text-primary">
            ${changeToPlan.price}/
            {removeSuffixFromBillingInterval(changeToPlan.billingInterval)}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between text-secondary">
        <span className="text-label-md">
          Amount due on{' '}
          <span className="italic">{formattedBillingCycleEndDate}</span>
        </span>

        <span className="text-label-md font-medium text-primary">
          {changeToPlan.price} USD
        </span>
      </div>
    </>
  );
};
