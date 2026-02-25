import type { GrowthCampaignModalStep } from '@repo/types/remote-config';
import type { FC } from 'react';
import type { GrowthCampaignMainContentProps } from '../growth-campaign-main-content.types';
import { ChevronRightIcon } from '@repo/icons/chevron-right';

import { Button } from '@repo/ui/button';
import { GrowthCampaignStepper } from '../growth-campaign-stepper';

type GrowthCampaignBrandingProps = GrowthCampaignMainContentProps & {
  stepIndicators: number[];
  data: GrowthCampaignModalStep;
};

export const GrowthCampaignBranding: FC<GrowthCampaignBrandingProps> = ({
  stepIndicators,
  selectedIndex,
  data,
  handleStepChange,
}) => {
  return (
    <div className="flex flex-col items-start justify-start gap-6 pt-5 pb-3 tablet:gap-8 tablet:p-6 laptop:h-full laptop:items-center laptop:justify-center laptop:gap-6 laptop:p-0">
      <div className="flex flex-col gap-1 tablet:gap-2">
        <div className="text-heading-md font-semibold text-primary tablet:text-heading-2xl">
          {data.title}
        </div>
        <div className="text-body-xs text-secondary tablet:text-body-md">
          {data.description}
        </div>
      </div>
      <GrowthCampaignStepper
        handleStepChange={handleStepChange}
        stepIndicators={stepIndicators}
        selectedIndex={selectedIndex}
        className="flex laptop:hidden"
      />

      <div className="dark flex h-12 w-full items-center justify-center">
        <Button
          variant="inverse"
          size="lg"
          onClick={() => handleStepChange(selectedIndex + 1)}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-body-md font-medium"
        >
          <span>Continue</span>
          <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
};
