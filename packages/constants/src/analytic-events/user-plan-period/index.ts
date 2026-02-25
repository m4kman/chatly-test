export enum PaidUserPlanPeriod {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export enum UserPlanPeriod {
  FREE = 'free',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export const INTERVAL_TO_PLAN_MAP = {
  monthly: PaidUserPlanPeriod.MONTHLY,
  quarterly: PaidUserPlanPeriod.QUARTERLY,
  yearly: PaidUserPlanPeriod.YEARLY,
};
