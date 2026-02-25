export enum BillingInterval {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export enum SubscriptionPlanName {
  MONTHLY = 'Monthly',
  QUARTERLY = 'Quarterly',
  YEARLY = 'Yearly',
}

export const BILLING_INTERVAL_TO_PLAN_NAME_MAP = {
  [BillingInterval.MONTHLY]: SubscriptionPlanName.MONTHLY,
  [BillingInterval.QUARTERLY]: SubscriptionPlanName.QUARTERLY,
  [BillingInterval.YEARLY]: SubscriptionPlanName.YEARLY,
};

export const PENDING_PLAN_CHANGE_STATUSES = [
  'pending_downgrade',
  'pending_upgrade',
];

export const DEFAULT_OFFERING_SECTION_HEADING = "What you'll get";

export const BILLING_INTERVAL_TO_MONTHS_MAP = {
  [BillingInterval.MONTHLY]: 1,
  [BillingInterval.QUARTERLY]: 3,
  [BillingInterval.YEARLY]: 12,
} as const;

export const PRO_PLAN_MODAL = {
  TITLE: 'Upgrade your plan 🚀',
  DESCRIPTION:
    'Get access to flagship AI models, unlimited chats, image generation and more',
} as const;

export const SUBSCRIPTION_CTA_LOCAL_STORAGE_KEYS = {
  SEEN: 'seen-subscription-cta',
} as const;

export enum CREDITS_TYPE_TO_PLAN_ID {
  FREE = 0,
  SUBSCRIPTION = 1,
  TOPUPS = 2,
}
