import type { FC } from 'react';
import { BillingInterval } from '@repo/constants/subscription';
import { cn } from '@repo/ui/cn';

import { getCutOffPrice } from '@/utils/subscription';

interface SubscriptionModalPricingProps {
  pricing: number;
  billingInterval: BillingInterval;
  discount: number;
}

export const SubscriptionModalPricing: FC<SubscriptionModalPricingProps> = ({
  pricing,
  billingInterval,
  discount,
}) => {
  const isMonthly = billingInterval === BillingInterval.MONTHLY;
  const cutoffPrice = getCutOffPrice({
    billingInterval,
    discount,
    price: pricing,
  });

  return (
    <div className="flex size-full max-h-24 flex-col gap-1">
      <p
        className={cn('text-heading-sm text-secondary', {
          'line-through': !isMonthly,
        })}
      >
        {isMonthly ? 'For only' : `$${cutoffPrice}`}
      </p>
      <div className="flex items-center gap-2">
        <p className="text-heading-xl font-bold text-primary">${pricing}</p>
        <div className="flex flex-col gap-0.5">
          <p className="text-body-md font-medium text-primary">per month</p>
          <p className="text-body-sm text-secondary">paid {billingInterval}</p>
        </div>
        {discount && (
          <div className="rounded-full border border-critical px-2 py-1 text-center text-body-sm font-bold text-critical">
            Save {discount}%
          </div>
        )}
      </div>
    </div>
  );
};
