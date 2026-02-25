import type { ClaimDiscountButtonProps } from './claim-discount-button.types';
import { SUBSCRIPTION_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { useState } from 'react';

import { useCopyToClipboard } from 'usehooks-ts';
import { useHistoryContext } from '@/contexts/history-context';
import { useCheckoutToPayment } from '@/hooks/payment/subscription';
import { useGetSubscriptionPlans } from '@/hooks/use-get-subscription-plans';
import { useProModalSubscription } from '@/hooks/use-pro-modal-subscription';
import { useUserStoreContext } from '@/stores/user-store';

import { navigateToSignInWithStripeRedirect } from '@/utils/auth/navigation';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';

export const useClaimDiscountButton = ({
  couponCode,
  coupon,
  handleButtonAnalyticsClick,
  discountPercentage,
  priceId,
}: ClaimDiscountButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const [, copy] = useCopyToClipboard();
  const { mutate: checkoutToPayment, isPending: isCheckoutPending } =
    useCheckoutToPayment();
  const { data: subscriptions } = useGetSubscriptionPlans();
  const { planToDisplay } = useProModalSubscription();
  const { deviceType } = useHistoryContext();
  const user = useUserStoreContext((state) => state.user);

  const handleButtonClick = () => {
    sessionStorage.setItem(
      SUBSCRIPTION_SESSION_STORAGE_KEYS.HAS_INITIATED_CHECKOUT,
      'true'
    );
    if (isCopied) return;

    let planToUse;

    if (priceId) {
      planToUse = Object.values(subscriptions ?? {})
        .flat()
        .find((item) => item.stripePriceId === priceId);
    } else {
      planToUse = subscriptions?.monthly.find(
        (item) => item.type === planToDisplay
      );
    }

    if (!planToUse) return;

    if (!user) {
      navigateToSignInWithStripeRedirect({
        priceId: planToUse.stripePriceId,
        quantity: 1,
        couponCode,
      });

      return;
    }

    if (planToUse.stripePriceId) {
      copy(coupon);

      checkoutToPayment(
        {
          priceId: planToUse.stripePriceId,
          coupon: couponCode,
          device: deviceType,
        },
        {
          onSuccess: (responseData) => {
            setIsCopied(true);
            setTimeout(() => {
              handleRedirectSuccess(responseData);
            }, 750);
          },
          onError: (error) => {
            handleRedirectError(error);
          },
        }
      );
    }
    try {
      handleButtonAnalyticsClick(planToUse, discountPercentage);
    } catch (error) {
      handleRedirectError(error);
    }
  };

  return {
    isCopied,
    handleButtonClick,
    loading: isCheckoutPending,
  };
};
