import type { FC } from 'react';

import { AuthShowcaseAvailableOn } from './auth-showcase-available-on';
import { AuthShowcaseRating } from './auth-showcase-rating';
import { GrowthReviewsShowcase } from './growth-rewiews-showcase';

export const GrowthCampaignAuthReviews: FC = () => {
  return (
    <div className="dark relative hidden h-full w-3/5 flex-col justify-end overflow-hidden rounded-xl bg-surface pb-32 laptop:flex">
      <GrowthReviewsShowcase />
      <div className="relative z-20 flex flex-col items-center gap-[110px]">
        <AuthShowcaseRating className="w-[309px] gap-8" />
        <AuthShowcaseAvailableOn
          className="*:text-bold gap-6 *:text-heading-sm"
          showPlatforms
        />
      </div>

      <div className="absolute inset-0 z-0 size-full bg-linear-to-b from-transparent via-[rgba(23,23,23,0.83)] to-[#171717]" />
    </div>
  );
};
