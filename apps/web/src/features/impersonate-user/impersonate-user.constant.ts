import type { ImpersonateUserType } from './impersonate-user.type';

export const IMPERSONATE_USER_TYPES = {
  EMAIL: 'email',
  USER_ID: 'userId',
  STRIPE_CUSTOMER_ID: 'stripeCustomerId',
} as const;

export const IMPERSONATE_USER_TYPE_LABELS: Record<ImpersonateUserType, string> =
  {
    [IMPERSONATE_USER_TYPES.EMAIL]: 'Email',
    [IMPERSONATE_USER_TYPES.USER_ID]: 'User ID',
    [IMPERSONATE_USER_TYPES.STRIPE_CUSTOMER_ID]: 'Stripe Customer ID',
  };
