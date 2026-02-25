import type { BillingInterval } from '@repo/constants/subscription';
import { DialogName } from '@repo/constants/dialogs';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { useDialogStore } from '@repo/stores/dialog-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { useShallow } from 'zustand/shallow';
import { useOrganizationContext } from '@/contexts/organization-context';
import { useActiveSubscriptionPlan } from '@/features/subscription-popup/subscription/active-subscription-plan/use-active-subscription-plan';
import { useGetOrganizationCredits } from '@/hooks/organization/use-get-organization-credits';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { usePromptLimits } from '@/hooks/use-prompt-limits';

export const useSubscriptionSuccessModal = () => {
  const { subscriptionSuccessConfig, subscriptionPlansFeatures } =
    useRemoteConfigStoreContext(
      useShallow((state) => ({
        subscriptionPlansFeatures: state.subscriptionPlansFeatures,
        subscriptionSuccessConfig: state.subscriptionSuccessConfig,
      }))
    );
  const router = useRouter();

  const { selectedOrganization } = useOrganizationContext();
  const setDialogOpen = useDialogStore((state) => state.setDialogOpen);

  const activePlanData = useActiveSubscriptionPlan();
  const { data: transformedData, isLoading } = useGetSubscriptionPlans();

  const { data: credits, isLoading: isCreditsLoading } =
    useGetOrganizationCredits();

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.push(ABSOLUTE_ROUTES.ROOT);
    }
  };
  const { getGenerationsByPriceId } = usePromptLimits();

  const getFeatureTokens = useCallback(
    (priceId: string, minimumCreditCount?: number) => {
      const tokens = getGenerationsByPriceId(priceId, minimumCreditCount);
      return tokens || '';
    },
    [getGenerationsByPriceId]
  );

  const activePlan = useMemo(
    () =>
      transformedData?.[
        activePlanData.billingInterval as BillingInterval
      ]?.find((plan) => plan.name === activePlanData.activePlanName),
    [transformedData, activePlanData]
  );

  const handleAddTeamMembers = () => {
    router.push(
      `${ABSOLUTE_ROUTES.ROOT}?${SEARCH_PARAM_KEYS.INVITE_ORG_ID}=${selectedOrganization?.id}`
    );
    setDialogOpen(DialogName.INVITE_MEMBER_DIALOG, true);
  };

  return {
    handleOpenChange,
    subscriptionSuccessConfig,
    subscriptionPlansFeatures,
    activePlanData,
    getFeatureTokens,
    transformedData,
    isLoading: isLoading || isCreditsLoading,
    activePlan,
    credits: credits?.total ?? 0,
    handleAddTeamMembers,
  };
};
