import { CREDITS_TYPE_TO_PLAN_ID } from '@repo/constants/subscription';
import { useGetOrganizationCredits } from '@/hooks/organization/use-get-organization-credits';

export const useGetCreditsInfo = () => {
  const { data: credits } = useGetOrganizationCredits();
  const { subscriptionCredits, topupCredits } = (() => {
    if (!credits?.tokens?.length) {
      return { subscriptionCredits: 0, topupCredits: 0 };
    }

    const subscription =
      credits.tokens.find(
        (c) => c.plan_id === CREDITS_TYPE_TO_PLAN_ID.SUBSCRIPTION
      )?.balance ?? 0;

    const topup =
      credits.tokens.find((c) => c.plan_id === CREDITS_TYPE_TO_PLAN_ID.TOPUPS)
        ?.balance ?? 0;

    return { subscriptionCredits: subscription, topupCredits: topup };
  })();

  return {
    credits,
    subscriptionCredits,
    topupCredits,
    totalCredits: credits?.total ?? 0,
  };
};
