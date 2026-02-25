import type { PaymentServerResponse } from '@repo/libs/api-clients/payment-client';
import type { StripePrice, Subscription } from '@repo/types/subscription';
import type { Dispatch, SetStateAction } from 'react';

import { useEffect } from 'react';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';

import { isLongerInterval } from '@/utils/subscription';
import { SWITCH_OPTIONS } from '../upgrade-plan-modal.utils';

interface UseChooseTimeFrameParams {
  wishPlan: StripePrice;
  moveToTab: Dispatch<SetStateAction<string>>;
  selectedTimeFrame: string;
  currentSubscription: Subscription | null;
  setSelectedTimeFrame: Dispatch<SetStateAction<string>>;
  prorationResponse: PaymentServerResponse<number> | undefined;
}

export const useChooseTimeFrame = ({
  wishPlan,
  selectedTimeFrame,
  moveToTab,
  currentSubscription,
  setSelectedTimeFrame,
  prorationResponse,
}: UseChooseTimeFrameParams) => {
  const nextHandler = () => moveToTab(selectedTimeFrame);

  const { activePlanName, activeStripeBillingInterval } =
    useUserSubscriptionInfo();

  const wishSubscriptionName = wishPlan.StripeProduct?.name;
  const wishSubscriptionInterval = wishPlan.billingInterval;
  const currentPrice = currentSubscription?.stripe?.StripePrice?.price;

  const shouldDisableImmediateAllocation = () => {
    if (prorationResponse?.result && prorationResponse.result < 0) return true;
    if (
      !currentPrice ||
      !activeStripeBillingInterval ||
      !activePlanName ||
      !wishSubscriptionName
    )
      return false;

    const currentMediaCredits = currentSubscription.stripe?.StripePrice.tokens;
    const wishMediaCredits = wishPlan.tokens;

    if (currentMediaCredits === undefined || wishMediaCredits === undefined)
      return false;

    if (currentPrice < wishPlan.price) return false;

    return (
      currentMediaCredits > wishMediaCredits ||
      isLongerInterval(activeStripeBillingInterval, wishSubscriptionInterval)
    );
  };

  const disableImmediate = shouldDisableImmediateAllocation();

  useEffect(() => {
    if (selectedTimeFrame === SWITCH_OPTIONS.IMMEDIATE && disableImmediate) {
      setSelectedTimeFrame(SWITCH_OPTIONS.LATER);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disableImmediate]);

  return {
    nextHandler,
    disableImmediateAllocation: disableImmediate,
  };
};
