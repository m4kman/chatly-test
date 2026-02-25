'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { Spinner } from '@/components/spinner';
import { useHistoryContext } from '@/contexts/history-context';
import { useCheckoutToPayment } from '@/hooks/payment/subscription';
import { useCoupon } from '@/hooks/use-coupon';
import { useUserStoreContext } from '@/stores/user-store';
import {
  handleRedirectError,
  handleRedirectSuccess,
} from '@/utils/subscription';

interface StripeRedirectProps {
  priceId: string;
  coupon: string;
}

export const StripeRedirect: FC<StripeRedirectProps> = ({
  priceId,
  coupon,
}) => {
  const router = useRouter();
  const checkoutToPaymentMutation = useCheckoutToPayment();
  const userSubscription = useUserStoreContext((state) => state.subscription);
  const { deviceType } = useHistoryContext();
  const { couponDetails } = useCoupon();
  useEffect(() => {
    if (userSubscription?.isActive) {
      return;
    }

    checkoutToPaymentMutation.mutate(
      {
        priceId,
        device: deviceType,
        coupon: coupon ?? couponDetails?.couponCode ?? '',
      },
      {
        onSuccess: handleRedirectSuccess,
        onError: handleRedirectError,
      }
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (userSubscription?.isActive) {
    router.push(ABSOLUTE_ROUTES.SUBSCRIPTION);
    return null;
  }

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Spinner className="size-12" />
    </div>
  );
};
