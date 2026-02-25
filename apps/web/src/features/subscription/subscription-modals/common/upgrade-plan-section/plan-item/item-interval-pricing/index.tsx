import type { FC } from 'react';

import type { PlanItemProps } from '../plan-items.types';
import { getProModalIntervalWisePricingWithDiscount } from '../plan-item.utils';

type ProItemIntervalPricingProps = Pick<
  PlanItemProps,
  'billingInterval' | 'price' | 'discountPercentages' | 'shouldApplyDiscount'
>;

export const ItemIntervalPricing: FC<ProItemIntervalPricingProps> = ({
  price,
  billingInterval,
  discountPercentages,
  shouldApplyDiscount = false,
}) => {
  return (
    <p className="text-label-md font-normal text-secondary">
      {getProModalIntervalWisePricingWithDiscount({
        price,
        billingInterval,
        discountPercentages,
        shouldApplyDiscount,
      })}
    </p>
  );
};
