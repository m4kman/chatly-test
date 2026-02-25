'use client';

import { SubscriptionProductType } from '@repo/types/subscription';
import { isLandingPageRoute } from '@repo/utils/url';
import { usePathname } from 'next/navigation';

import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUtmModel } from '@/hooks/use-utm-model';

/**
 * Custom hook to determine if an item requires a Pro subscription to access.
 *
 * @returns An object containing the function to check Pro access requirement.
 */
export const useProItem = () => {
  const pathname = usePathname();
  const { isUtmModelFlow } = useUtmModel();

  const { activePlanName, isSubscriptionActive } = useUserSubscriptionInfo();
  const isStarterPlan = activePlanName === SubscriptionProductType.STARTER;

  /**
   * Determines if an item requires a subscription to access.
   *
   * @param {object} params - The parameters for checking Pro access requirement.
   * @param {boolean} params.isPro - A boolean indicating if the item requires Pro access.
   * @param {boolean} params.isModelSelection - A boolean indicating if this is a model selection.
   * @returns A boolean indicating whether the item requires Pro access and the subscription is not active.
   */
  const checkProAccessRequirement = ({
    isPro = false,
    isModelSelection = false,
  }: {
    isPro?: boolean;
    isModelSelection?: boolean;
  }): boolean => {
    const hasAccessFromSubscription = isModelSelection
      ? !isSubscriptionActive || isStarterPlan
      : !isSubscriptionActive;

    return (
      hasAccessFromSubscription &&
      isPro &&
      !isUtmModelFlow &&
      !isLandingPageRoute(pathname)
    );
  };

  return { checkProAccessRequirement, activePlanName };
};
