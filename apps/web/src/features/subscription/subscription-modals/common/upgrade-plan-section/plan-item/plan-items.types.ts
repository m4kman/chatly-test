import type {
  BillingInterval,
  SubscriptionPlanName,
} from '@repo/constants/subscription';
import type { DiscountPercentages } from '@repo/types/remote-config';
import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { Dispatch, SetStateAction } from 'react';

export interface PlanItemProps {
  tokens: SubscriptionPlanItemType['tokens'];
  price: SubscriptionPlanItemType['price'];
  billingInterval: SubscriptionPlanItemType['billingInterval'];
  name: SubscriptionPlanName;
  isCurrentlySelected: boolean;
  setCurrentlySelectedItem: Dispatch<SetStateAction<BillingInterval>>;
  planType: string;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
  discountBadgeValues: DiscountPercentages;
}
export type GetModalIntervalWisePricingParams = Pick<
  PlanItemProps,
  'price' | 'billingInterval' | 'shouldApplyDiscount'
>;
