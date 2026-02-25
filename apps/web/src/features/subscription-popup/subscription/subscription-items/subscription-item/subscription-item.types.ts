import type { DiscountPercentages } from '@repo/types/remote-config';
import type {
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
} from '@repo/types/subscription';

export interface SubscriptionItemProps {
  index: number;
  to?: string;
  btnText: SubscriptionPlanItemLabel;
  subscriptionPlan: SubscriptionPlanItemType;
  onClickHandler: () => Promise<void>;
  isDisabled?: boolean;
  hasExistingRevenueCatSubscription?: boolean;
  monthlyPrice: number;
  discountPercentages: DiscountPercentages;
  shouldApplyDiscount?: boolean;
}
