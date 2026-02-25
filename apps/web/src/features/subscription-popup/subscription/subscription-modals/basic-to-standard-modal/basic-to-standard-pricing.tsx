import type { DiscountPercentages } from '@repo/types/remote-config';
import type { FC } from 'react';
import {
  BILLING_INTERVAL_TO_MONTHS_MAP,
  BillingInterval,
} from '@repo/constants/subscription';

import { ItemIntervalPricing } from '@/features/subscription/subscription-modals/common/upgrade-plan-section/plan-item/item-interval-pricing';

interface BasicToStandardPricingProps {
  billingInterval: BillingInterval;
  price: number;
  name: string;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
}
export const BasicToStandardPricing: FC<BasicToStandardPricingProps> = ({
  billingInterval,
  price,
  name,
  discountPercentages,
  shouldApplyDiscount = false,
}) => {
  const monthsInBillingInterval =
    BILLING_INTERVAL_TO_MONTHS_MAP[billingInterval];
  const discountedPrice = shouldApplyDiscount
    ? price - (price * discountPercentages[billingInterval]) / 100
    : price;
  const perMonthPrice = discountedPrice / monthsInBillingInterval;

  return (
    <div className="flex w-full items-start justify-between">
      <div className="flex w-full gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-label-lg font-semibold text-primary">{name}</p>
          <div className="flex gap-2">
            <ItemIntervalPricing
              price={price}
              billingInterval={billingInterval}
              discountPercentages={discountPercentages}
              shouldApplyDiscount={shouldApplyDiscount}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center">
        <p className="text-label-lg font-medium text-primary">
          {billingInterval !== BillingInterval.MONTHLY && (
            <span className="text-secondary-disabled line-through">$20</span>
          )}
          &nbsp;${perMonthPrice}/month
        </p>
      </div>
    </div>
  );
};
