import type { FC } from 'react';
import type { PlanItemProps } from '../plan-items.types';

import { StarIcon } from '@repo/icons/star-icon';

import { cn } from '@repo/ui/cn';
import { formatCompactNumber } from '@repo/utils/numbers';
import { getDailyPrice } from '@/utils/subscription';

type ItemDailyPricingProps = Pick<
  PlanItemProps,
  | 'tokens'
  | 'billingInterval'
  | 'price'
  | 'isCurrentlySelected'
  | 'discountPercentages'
  | 'shouldApplyDiscount'
>;

export const ItemDailyPricing: FC<ItemDailyPricingProps> = ({
  tokens,
  price,
  billingInterval,
  isCurrentlySelected,
  discountPercentages,
  shouldApplyDiscount = false,
}) => {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-end gap-1">
        <StarIcon className="size-3.5 text-label-sm font-normal text-secondary" />
        {formatCompactNumber(tokens)}
      </div>
      <p
        className={cn('text-body-sm font-medium text-primary', {
          'font-semibold': isCurrentlySelected,
        })}
      >
        $
        {getDailyPrice({
          price,
          billingInterval,
          discountPercentages,
          shouldApplyDiscount,
        })}
        /day
      </p>
    </div>
  );
};
