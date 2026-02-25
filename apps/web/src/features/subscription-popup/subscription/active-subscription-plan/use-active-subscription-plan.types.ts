import type { BillingInterval } from '@repo/constants/subscription';
import type {
  CurrentStatus,
  RevenueCatBillingInterval,
  RevenueCatProduct,
  RevenueCatSubscriptionPlatform,
  Stripe,
  StripePrice,
} from '@repo/types/subscription';
import type { ReactNode } from 'react';

export interface UseActiveSubscriptionPlanReturn {
  stripeSubscription: Stripe | undefined;
  isPendingPlanChange: boolean;
  renewalDate: string;
  planName: ReactNode;
  activePlanName: string;
  isCancelled: boolean;
  isActive: boolean;
  isFailed: boolean;
  isPastDue: boolean;
  expiresIn: string;
  currentlySubscribedPlan?: StripePrice | RevenueCatProduct;
  hasStripeSubscription: boolean;
  hasExistingRevenueCatSubscription: boolean;
  billingInterval: RevenueCatBillingInterval | BillingInterval | undefined;
  revenueCatSubscriptionPlatfrom: RevenueCatSubscriptionPlatform | undefined;
  currentStatus: CurrentStatus | null | undefined;
  pendingPlanName: string | undefined;
  totalCredits: number | undefined;
  subscriptionCredits: number | undefined;
  topupCredits: number | undefined;
  seats: number | undefined;
}
