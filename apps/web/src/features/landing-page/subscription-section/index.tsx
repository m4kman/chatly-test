'use client';

import type { FC } from 'react';

import { ManageSubscriptionSection } from '@/features/subscription-popup/subscription';

export const SubscriptionSection: FC = () => {
  return (
    <div
      id="pricing"
      className="mx-auto flex w-full max-w-[964px] flex-col items-center gap-6 tablet:gap-8 desktop:gap-12"
    >
      <ManageSubscriptionSection isLandingPage />
    </div>
  );
};
