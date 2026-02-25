'use client';

import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import type { UseActiveSubscriptionPlanReturn } from './use-active-subscription-plan.types';

import { cn } from '@repo/ui/cn';
import { ActiveSubscriptionPlanHeader } from './active-subscription-plan-header';

interface ActiveSubscriptionPlanProps extends PropsWithClassName {
  activePlanData: UseActiveSubscriptionPlanReturn;
  shouldShowCancelButton: boolean;
  handleCancelSubscription: () => void;
}

export const ActiveSubscriptionPlan: FC<ActiveSubscriptionPlanProps> = ({
  activePlanData,
  className,
  shouldShowCancelButton,
  handleCancelSubscription,
}) => {
  return (
    (activePlanData.hasStripeSubscription ||
      activePlanData.hasExistingRevenueCatSubscription) && (
      <div
        className={cn(
          'flex w-full flex-col gap-4 rounded-2xl bg-surface p-4 laptop:p-6 desktop-sm:w-[768px]',
          className
        )}
      >
        <ActiveSubscriptionPlanHeader
          activePlanData={activePlanData}
          shouldShowCancelButton={shouldShowCancelButton}
          handleCancelSubscription={handleCancelSubscription}
        />
      </div>
    )
  );
};
