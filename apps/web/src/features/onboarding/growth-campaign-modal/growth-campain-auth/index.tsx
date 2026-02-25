import type { FC } from 'react';
import { LogoWithText } from '@repo/icons/logo-with-text';

import { AuthForm } from '@/features/auth/auth-form';

import { GrowthCampaignAuthReviews } from './growth-campaign-auth-reviews';

export const GrowthCampaignAuth: FC = () => {
  return (
    <div className="flex size-full">
      <GrowthCampaignAuthReviews />
      <div className="flex size-full flex-col items-center justify-start px-4 py-16 tablet:p-16 laptop:w-2/5">
        <LogoWithText className="h-[37px] w-28 text-primary tablet:h-12 tablet:w-36" />
        <AuthForm className="size-full gap-7 p-0 tablet:w-full" />
      </div>
    </div>
  );
};
