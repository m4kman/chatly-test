import type { FeatureDetails } from '@repo/types/remote-config';
import type {
  RevenueCatProduct,
  StripePrice,
  SubscriptionPlanItemLabel,
  SubscriptionPlanItemType,
} from '@repo/types/subscription';
import { FeatureList } from '@repo/constants/features';
import { BILLING_INTERVAL_TO_PLAN_NAME_MAP } from '@repo/constants/subscription';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { ModelValues } from '@repo/types/remote-config';
import { SubscriptionProductType } from '@repo/types/subscription';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';

import { useShallow } from 'zustand/react/shallow';
import { toast } from '@/components/toast';
import { useIsOrganizationOwner } from '@/hooks/organization/use-is-organization-owner';
import { useCoupon } from '@/hooks/use-coupon';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserStoreContext } from '@/stores/user-store';
import { getCurrentPlanComparison } from '@/utils/subscription';
import { getUtmPlan } from '@/utils/utm';

interface UseSubscriptionFeaturesParams {
  plans: SubscriptionPlanItemType[];
  subscribedPriceItem: StripePrice | RevenueCatProduct | undefined;
  isPendingPlanChange: boolean;
  pendingPriceItemId: number | null | undefined;
  getOnClickHandler: (
    currentPriceItem: SubscriptionPlanItemType,
    labelWithoutFail: SubscriptionPlanItemLabel
  ) => () => Promise<void>;
  hasExistingRevenueCatSubscription: boolean;
  isStripePastDue: boolean;
}

export const useSubscriptionFeatures = (
  params: UseSubscriptionFeaturesParams
) => {
  const {
    plans,
    subscribedPriceItem,
    isPendingPlanChange,
    pendingPriceItemId,
    getOnClickHandler,
    hasExistingRevenueCatSubscription,
    isStripePastDue,
  } = params;

  const {
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  } = useIsOrganizationOwner();

  const { getGenerationsByPriceId } = usePromptLimits();
  const { isUtmPlanBasic } = getUtmPlan();

  const [isLoading, setisLoading] = useState<SubscriptionProductType | null>(
    null
  );
  const [expandedPlanIds, setExpandedPlanIds] = useState<
    Record<number, boolean>
  >({});
  const router = useRouter();
  const user = useUserStoreContext((state) => state.user);
  const { models, imageGenModels } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      models: state.models,
      imageGenModels: state.imageGenModels,
    }))
  );

  const { discountPercentages } = useCoupon();

  const filteredPlans = useMemo(() => {
    if (isUtmPlanBasic) {
      return plans;
    }
    return plans.filter(
      (plan) =>
        plan.name !== SubscriptionProductType.BASIC &&
        plan.name !== SubscriptionProductType.STARTER
    );
  }, [plans, isUtmPlanBasic]);

  const basicPlanIndex = useMemo(() => {
    return plans.findIndex(
      (plan) =>
        plan.name === SubscriptionProductType.BASIC ||
        plan.name === SubscriptionProductType.STARTER
    );
  }, [plans]);

  const filterAvailableArray = useCallback(
    (available: FeatureDetails['available']) => {
      if (isUtmPlanBasic || basicPlanIndex === -1) {
        return available;
      }
      return available.filter((_, index) => index !== basicPlanIndex);
    },
    [isUtmPlanBasic, basicPlanIndex]
  );

  const filterDetailValues = useCallback(
    (values: (string | string[])[]) => {
      if (isUtmPlanBasic || basicPlanIndex === -1) {
        return values;
      }
      return values.filter((_, index) => index !== basicPlanIndex);
    },
    [isUtmPlanBasic, basicPlanIndex]
  );

  const filterModelValues = useCallback(
    (values: ModelValues[]) => {
      if (isUtmPlanBasic || basicPlanIndex === -1) {
        return values;
      }
      return values.filter((_, index) => index !== basicPlanIndex);
    },
    [isUtmPlanBasic, basicPlanIndex]
  );

  const getOriginalPlanIndex = useCallback(
    (filteredIndex: number) => {
      if (isUtmPlanBasic || basicPlanIndex === -1) {
        return filteredIndex;
      }
      return filteredIndex < basicPlanIndex ? filteredIndex : filteredIndex + 1;
    },
    [isUtmPlanBasic, basicPlanIndex]
  );

  const getButtonText = useCallback(
    (
      plan: SubscriptionPlanItemType,
      currentSubscribedPriceItem: StripePrice | RevenueCatProduct | undefined,
      currentIsPendingPlanChange: boolean,
      currentPendingPriceItemId: number | null | undefined
    ): SubscriptionPlanItemLabel => {
      if (!currentSubscribedPriceItem) {
        return 'Subscribe';
      }

      if (currentSubscribedPriceItem.id === plan.id) {
        return 'Subscribed';
      }

      if (currentIsPendingPlanChange && currentPendingPriceItemId === plan.id) {
        return currentSubscribedPriceItem.price > plan.price
          ? 'Pending Downgrade'
          : 'Pending Upgrade';
      }

      if (currentSubscribedPriceItem.price > plan.price) {
        return 'Downgrade';
      }
      return 'Upgrade';
    },
    []
  );

  const getButtonProps = useCallback(
    (plan: SubscriptionPlanItemType) => {
      const btnText = getButtonText(
        plan,
        subscribedPriceItem,
        isPendingPlanChange,
        pendingPriceItemId
      );
      const { to, label: labelWithoutFail } = getCurrentPlanComparison(
        plan,
        hasExistingRevenueCatSubscription ? undefined : subscribedPriceItem,
        isPendingPlanChange
      );
      const onClickHandler = getOnClickHandler(plan, labelWithoutFail);

      const handleButtonClick = async () => {
        setisLoading(plan.name);
        try {
          await onClickHandler();
          if (to && user)
            router.push(to, {
              scroll: false,
            });
        } catch {
          toast.error('There was an error processing your request');
        } finally {
          setisLoading(null);
        }
      };

      return {
        handleButtonClick,
        isDisabled:
          isPendingPlanChange ||
          hasExistingRevenueCatSubscription ||
          isStripePastDue ||
          (subscribedPriceItem ? subscribedPriceItem.id === plan.id : false),
        isLoading: isLoading === plan.name,
        btnTextModifier: (buttonText: SubscriptionPlanItemLabel) => {
          switch (buttonText) {
            case 'Subscribed':
              return 'Current Plan';
            case 'Downgrade':
            case 'Upgrade':
              return `Switch to ${BILLING_INTERVAL_TO_PLAN_NAME_MAP[plan.billingInterval]}`;
            default:
              return buttonText;
          }
        },
        btnText,
      };
    },
    [
      isLoading,
      subscribedPriceItem,
      isPendingPlanChange,
      pendingPriceItemId,
      getOnClickHandler,
      hasExistingRevenueCatSubscription,
      isStripePastDue,
      user,
      router,
      getButtonText,
    ]
  );

  const getModels = useCallback(
    (feature: FeatureList, value: ModelValues) => {
      if (feature === FeatureList.AI_CHAT) {
        if (value === ModelValues.Pro) {
          return models?.filter((model) => model.isPro) || [];
        }
        return models?.filter((model) => !model.isPro) || [];
      }
      if (feature === FeatureList.IMAGE_GENERATION) {
        return value === ModelValues.Limited
          ? [{ name: 'Limited', image: '' }]
          : imageGenModels || [];
      }

      return [];
    },
    [models, imageGenModels]
  );

  const isPlanShowingAllModels = useCallback(
    (planId: number) => Boolean(expandedPlanIds[planId]),
    [expandedPlanIds]
  );

  const togglePlanModels = useCallback((planId: number) => {
    setExpandedPlanIds((prevState) => ({
      ...prevState,
      [planId]: !prevState[planId],
    }));
  }, []);

  return {
    filteredPlans,
    getButtonProps,
    getModels,
    isPlanShowingAllModels,
    togglePlanModels,
    hasExistingRevenueCatSubscription,
    getGenerationsByPriceId,
    filterAvailableArray,
    filterDetailValues,
    filterModelValues,
    getOriginalPlanIndex,
    isUtmPlanBasic,
    freeModels: models?.filter((model) => !model.isPro) || [],
    discountPercentages,
    isOrganizationOwner,
    organizationOwnerTooltipProps,
    organizationOwnerButtonText,
  };
};
