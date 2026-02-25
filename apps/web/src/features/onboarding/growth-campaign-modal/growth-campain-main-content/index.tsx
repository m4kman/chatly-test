import type { FC } from 'react';
import type { GrowthCampaignMainContentProps } from './growth-campaign-main-content.types';

import { LogoWithText } from '@repo/icons/logo-with-text';
import { GrowthCampaignBranding } from './growth-campaign-branding';
import { GrowthCampaignStepper } from './growth-campaign-stepper';
import { GrowthCampaignVideo } from './growth-campaign-video';
import { useGrowthCampaignMainContent } from './use-growth-campaign-main-content';

export const GrowthCampaignMainContent: FC<GrowthCampaignMainContentProps> = ({
  selectedIndex,
  handleStepChange,
}) => {
  const { growthCampainModalSteps, stepIndicators, poster, video } =
    useGrowthCampaignMainContent({ selectedIndex });
  return (
    <div className="flex size-full flex-col laptop:flex-row">
      <div className="flex size-full items-center justify-center rounded-xl bg-surface-inverse p-4 tablet:p-12 laptop:w-3/5 laptop:p-11 desktop:p-[52px]">
        <GrowthCampaignVideo poster={poster} video={video} />
      </div>
      <div className="flex flex-col items-center laptop:h-full laptop:w-2/5 laptop:px-6 laptop:py-11 desktop:p-16">
        <LogoWithText className="hidden text-primary laptop:flex laptop:h-12 laptop:w-48" />
        <GrowthCampaignBranding
          data={growthCampainModalSteps[selectedIndex]}
          stepIndicators={stepIndicators}
          selectedIndex={selectedIndex}
          handleStepChange={handleStepChange}
        />
        <GrowthCampaignStepper
          handleStepChange={handleStepChange}
          stepIndicators={stepIndicators}
          selectedIndex={selectedIndex}
          className="hidden laptop:flex"
        />
      </div>
    </div>
  );
};
