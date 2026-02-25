import { UserPlanPeriod } from '@repo/constants/analytic-events/user-plan-period';
import { BillingInterval } from '@repo/constants/subscription';

export const BILLING_INTERVAL_TO_USER_PLAN_PERIOD_MAP: Record<
  BillingInterval,
  UserPlanPeriod
> = {
  [BillingInterval.MONTHLY]: UserPlanPeriod.MONTHLY,
  [BillingInterval.QUARTERLY]: UserPlanPeriod.QUARTERLY,
  [BillingInterval.YEARLY]: UserPlanPeriod.YEARLY,
};
