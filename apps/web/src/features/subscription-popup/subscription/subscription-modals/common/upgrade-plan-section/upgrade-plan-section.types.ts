import type { BillingInterval } from '@repo/constants/subscription';
import type { PropsWithClassName } from '@repo/types/common';
import type { DiscountPercentages } from '@repo/types/remote-config';
import type { SubscriptionProductType } from '@repo/types/subscription';
import type { Dispatch, SetStateAction } from 'react';

export interface UpgradePlanSectionProps extends PropsWithClassName {
  isOpen: boolean;
  currentlySelectedItem: BillingInterval;
  setCurrentlySelectedItem: Dispatch<SetStateAction<BillingInterval>>;
  title: string;
  description: string;
  isDailyLimitModal?: boolean;
  planType: SubscriptionProductType;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  discountBadgeValues: DiscountPercentages;
}

export type UseUpgradePlanSectionParams = Omit<
  UpgradePlanSectionProps,
  | 'className'
  | 'title'
  | 'description'
  | 'planType'
  | 'discountPercentages'
  | 'shouldApplyDiscount'
  | 'discountBadgeValues'
> & {
  planType?: SubscriptionProductType;
};
