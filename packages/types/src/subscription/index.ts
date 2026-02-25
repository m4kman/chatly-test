import type { PageName } from '@repo/constants/analytic-events/page-name';
import type { FeatureList } from '@repo/constants/features';
import type { BillingInterval } from '@repo/constants/subscription';
import type { UserProductEnum } from '@repo/constants/user';

export enum InvoiceStatus {
  ACTIVE = 'active',
  PAST_DUE = 'past_due',
  UNPAID = 'unpaid',
  CANCELED = 'canceled',
  INCOMPLETE = 'incomplete',
  INCOMPLETE_EXPIRED = 'incomplete_expired',
  TRIALING = 'trialing',
  PAUSED = 'paused',
}

export enum CurrentStatus {
  ACTIVE = 'active',
  PENDING_UPGRADE = 'pending_upgrade',
  PENDING_DOWNGRADE = 'pending_downgrade',
  PENDING_CANCELLATION = 'pending_cancellation',
}

export enum SubscriptionProductType {
  FREE = 'Free',
  STARTER = 'Starter',
  BASIC = 'Basic',
  VYRO = 'vyro.ai',
  STANDARD = 'Standard',
  PRO = 'Professional',
  TEAMS_CREATOR = 'Teams Creator',
  TEAMS_SCALE = 'Teams Scale',
}

export const SubscriptionBusinessType = {
  INDIVIDUAL: 'individual',
  ENTERPRISE: 'enterprise',
} as const;

export type SubscriptionPlanItemLabel =
  | 'Downgrade'
  | 'Pending Downgrade'
  | 'Pay Invoice'
  | 'Upgrade'
  | 'Pending Upgrade'
  | 'Subscribe'
  | 'Subscribed'
  | 'Request Upgrade'
  | 'Default';

export interface StripePriceDetail {
  maxQuantity: number;
  unitAmount: number;
}

export interface StripeProduct {
  name: SubscriptionProductType;
  businessType: SubscriptionBusinessValue;
  productType: string;
  vyroClientId: string;
  validPlatform: string;
}

export enum RevenueCatBillingInterval {
  WEEKLY = 'weekly',
  YEARLY = 'yearly',
  WEEKLY_STANDARD = 'weekly_standard',
  YEARLY_STANDARD = 'yearly_standard',
}

export enum RevenueCatSubscriptionPlatform {
  PLAY_STORE = 'PLAY_STORE',
  APP_STORE = 'APP_STORE',
}

export interface StripePrice {
  id: number;
  name?: SubscriptionProductType;
  priceDetails: StripePriceDetail[];
  maxQuantity: number;
  minQuantity: number;
  stripePriceId: string;
  price: number;
  billingInterval: BillingInterval;
  priceType?: string;
  currency: string;
  StripeProduct?: StripeProduct;
  tokens: number;
  seats: number;
}

export interface Stripe {
  id: number;
  userId: string;
  invoiceStatus: InvoiceStatus;
  currentStatus?: CurrentStatus | null;
  newPriceId?: number | null;
  startDate: string;
  endDate: string;
  StripePrice: StripePrice;
  stripeSubscriptionId: string;
  orgId: string;
}

export interface RevenueCatProduct {
  id: number;
  identifier: string;
  price: number;
  currency: string;
  name: RevenueCatBillingInterval;
  productType: string;
  store: RevenueCatSubscriptionPlatform;
  validPlatform: string;
  entitlement: string;
  vyroClientId: string;
}
export interface RevenueCat {
  id: number;
  userId: string;
  subscriptionStatus: string;
  startDate: string;
  endDate: string;
  gracePeriod: string;
  originalTransactionId: string;
  RevenuecatProduct: RevenueCatProduct | null;
  nextProduct: RevenueCatProduct | null;
}
export interface Subscription {
  isActive: boolean;
  stripe: Stripe | null;
  revenueCat: RevenueCat | null;
}

export interface SubscriptionResponse {
  subscription: Subscription;
  useSharedStripe: boolean;
  productValidFor: UserProductEnum;
}

export interface SubscriptionProduct extends StripeProduct {
  id: number;
  stripeProductId: string;
  StripePrice: StripePrice[];
}

export interface SessionExpireResponse {
  price: number;
  customerId: string;
  paidPrice: number;
  currency: string;
  currencyPrice: number;
  chargeId: string;
  weekly: boolean;
  discountAmount: number;
  discountPercentage: number;
  coupon: string;
  tax: number;
  billingInterval: string;
  email: string;
  isUpgrade: boolean;
  isDowngrade: boolean;
}

export interface RedirectionResponse {
  message: string;
  url: string;
}

export type SubscriptionBusinessValue =
  (typeof SubscriptionBusinessType)[keyof typeof SubscriptionBusinessType];

export interface SubscriptionPlanItemType extends Omit<
  StripePrice,
  'StripeProduct'
> {
  name: SubscriptionProductType;
  description: string;
  isPopular: boolean;
  type: SubscriptionProductType;
  businessType: SubscriptionBusinessValue;
}

export interface CheckoutToPaymentParams {
  priceId: string;
  coupon?: string;
  cancelRedirectSearchParams?: Record<string, string>;
  device: string;
  firstPageView: string | PageName;
  country: string;
  toolName: FeatureList;
  organizationId: string;
}

export type CheckoutToPaymentResponse = RedirectionResponse;

export type GoToStripeBillingResponse = RedirectionResponse;

export interface SubscriptionItemOfferingsProps {
  planName: SubscriptionProductType;
  billingInterval: BillingInterval;
}

interface StripeSubscriptionInfo {
  hasStripeSubscription: true;
  stripeSubscription: NonNullable<Subscription['stripe']>;
  subscribedPriceItem: StripePrice;
  activePlanName: SubscriptionProductType;
  activeStripeBillingInterval: BillingInterval;
  stripeExpiresIn: string;
  stripeFormattedBillingCycleEndDate: string;
  isStripeFailed: boolean;
  isStripePastDue: boolean;
  isStripeCanceled: boolean;
  isSubscriptionActive: boolean;
  billingInterval: BillingInterval;
  revenueCatSubscriptionPlatfrom: undefined;
  hasExistingRevenueCatSubscription: false;
}

interface RevenueCatSubscriptionInfo {
  hasStripeSubscription: false;
  stripeSubscription: undefined;
  subscribedPriceItem: RevenueCatProduct;
  activePlanName: RevenueCatBillingInterval;
  activeStripeBillingInterval: undefined;
  stripeExpiresIn: string;
  stripeFormattedBillingCycleEndDate: string;
  isStripeFailed: false;
  isStripePastDue: false;
  isStripeCanceled: false;
  isSubscriptionActive: boolean;
  billingInterval: RevenueCatBillingInterval | undefined;
  revenueCatSubscriptionPlatfrom: RevenueCatSubscriptionPlatform | undefined;
  hasExistingRevenueCatSubscription: true;
}

interface NoSubscriptionInfo {
  hasStripeSubscription: false;
  stripeSubscription: undefined;
  subscribedPriceItem: undefined;
  activePlanName: SubscriptionProductType.FREE;
  activeStripeBillingInterval: undefined;
  stripeExpiresIn: string;
  stripeFormattedBillingCycleEndDate: string;
  isStripeFailed: false;
  isStripePastDue: false;
  isStripeCanceled: false;
  isSubscriptionActive: false;
  billingInterval: undefined;
  revenueCatSubscriptionPlatfrom: undefined;
  hasExistingRevenueCatSubscription: false;
}

export type GetUserSubscriptionInfoResult =
  | StripeSubscriptionInfo
  | RevenueCatSubscriptionInfo
  | NoSubscriptionInfo;

export interface GetChurnkeyHashResponse {
  churnkeyHash: string;
  stripeCustomerId: string;
}

export interface TopUpStripePrice {
  id: number;
  stripePriceId: string;
  price: number;
  priceDetails: string;
  billingInterval: 'one_time';
  tokens: number;
  seats: number;
  currency: string;
  maxQuantity: number;
  minQuantity: number;
}

export interface TopUpProduct {
  id: number;
  name: string;
  stripeProductId: string;
  vyroClientId: string;
  productType: 'one_time';
  businessType: string;
  validPlatform: string;
  useSharedStripe: boolean;
  StripePrice: TopUpStripePrice[];
}

export interface CheckoutToTopUpParams {
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  country: string;
  organizationId: string;
}

export type CheckoutToTopUpResponse = RedirectionResponse;
