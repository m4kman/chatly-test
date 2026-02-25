import type { FC } from 'react';
import type { PlanItemProps } from './plan-items.types';
import { BillingInterval } from '@repo/constants/subscription';

import { cn } from '@repo/ui/cn';

import { PopularPlanTag } from '../popular-plan-tag';
import { DiscountLabel } from './discount-label';
import { ItemDailyPricing } from './item-daily-pricing';
import { ItemIntervalPricing } from './item-interval-pricing';

export const PlanItem: FC<PlanItemProps> = ({
  tokens,
  price,
  billingInterval,
  name,
  isCurrentlySelected,
  setCurrentlySelectedItem,
  planType,
  discountPercentages,
  shouldApplyDiscount = false,
  discountBadgeValues,
}) => {
  return (
    <button
      type="button"
      onClick={() => setCurrentlySelectedItem(billingInterval)}
      className={cn(
        'relative flex h-fit w-full flex-col items-center justify-between gap-2 rounded-2xl border-[1.5px] border-secondary px-4 py-3 text-start hover:bg-surface-secondary',
        {
          'border-inverse': isCurrentlySelected,
        }
      )}
      aria-label={`Select ${billingInterval}`}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex w-full items-center justify-between">
          <div className="flex w-full items-center gap-3">
            <div
              className={cn('size-5 rounded-full border-2 border-tertiary', {
                'border-[5px] border-inverse': isCurrentlySelected,
              })}
            />
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <p className="text-label-md font-medium text-nowrap text-primary">
                  {planType} {name}
                </p>
                {
                  <DiscountLabel
                    discountValue={discountBadgeValues[billingInterval]}
                  />
                }
              </div>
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
            <ItemDailyPricing
              isCurrentlySelected={isCurrentlySelected}
              price={price}
              billingInterval={billingInterval}
              discountPercentages={discountPercentages}
              shouldApplyDiscount={shouldApplyDiscount}
              tokens={tokens}
            />
          </div>
        </div>
      </div>
      {billingInterval === BillingInterval.YEARLY && <PopularPlanTag />}
    </button>
  );
};
