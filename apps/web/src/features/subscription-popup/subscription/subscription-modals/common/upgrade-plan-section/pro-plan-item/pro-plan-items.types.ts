import type { BillingInterval } from '@repo/constants/subscription';
import type { SubscriptionPlanItemType } from '@repo/types/subscription';
import type { Dispatch, SetStateAction } from 'react';

export interface PlanItemProps {
  price: SubscriptionPlanItemType['price'];
  billingInterval: SubscriptionPlanItemType['billingInterval'];
  name: SubscriptionPlanItemType['name'];
  isCurrentlySelected: boolean;
  setCurrentlySelectedItem: Dispatch<SetStateAction<BillingInterval>>;
  planType: string;
}
export type GetModalIntervalWisePricingParams = Pick<
  PlanItemProps,
  'price' | 'billingInterval'
>;
