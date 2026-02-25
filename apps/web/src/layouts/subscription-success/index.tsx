import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

import { SubscriptionSuccessTopBar } from './subscription-success-navbar';

export const SubscriptionSuccessLayout: FC<PropsWithChildren> = ({
  children,
}) => {
  return (
    <div className="h-screen overflow-hidden bg-primary">
      <SubscriptionSuccessTopBar />
      {children}
    </div>
  );
};
