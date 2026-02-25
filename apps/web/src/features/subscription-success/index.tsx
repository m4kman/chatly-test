'use client';

import type { FC } from 'react';

import { Spinner } from '@/components/spinner';
import { SubscriptionSuccessModal } from './subscription-success-modal';
import { useSubscriptionSuccess } from './use-subscription-success';

interface SubscriptionSuccessProps {
  checkoutSessionId: string;
}

export const SubscriptionSuccess: FC<SubscriptionSuccessProps> = ({
  checkoutSessionId,
}) => {
  const { isLoading } = useSubscriptionSuccess(checkoutSessionId);

  if (isLoading) {
    return (
      <div className="flex size-full items-center justify-center">
        <Spinner className="size-8 -translate-y-14" />
      </div>
    );
  }

  return <SubscriptionSuccessModal />;
};
