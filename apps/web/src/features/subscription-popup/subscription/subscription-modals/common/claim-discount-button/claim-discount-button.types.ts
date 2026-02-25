import type { SubscriptionPlanItemType } from '@repo/types/subscription';

export interface ClaimDiscountButtonProps {
  couponCode: string;
  coupon: string;
  handleButtonAnalyticsClick: (
    plan: SubscriptionPlanItemType,
    discountPercentage: number
  ) => void;
  discountPercentage: number;
  priceId?: string;
}
