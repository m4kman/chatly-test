import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import type { GrowthCampaignMainContentProps } from '../growth-campaign-main-content.types';

import { cn } from '@repo/ui/cn';

type GrowthCampaignStepperProps = PropsWithClassName &
  GrowthCampaignMainContentProps & {
    stepIndicators: number[];
  };

export const GrowthCampaignStepper: FC<GrowthCampaignStepperProps> = ({
  stepIndicators,
  selectedIndex,
  className,
  handleStepChange,
}) => {
  return (
    <div
      className={cn(
        'flex w-full items-center justify-center gap-[7px] text-primary',
        className
      )}
    >
      {stepIndicators.map((_, index) => (
        <button
          // eslint-disable-next-line react/no-array-index-key -- Static step indicators for pagination dots
          key={`step-${index}`}
          type="button"
          onClick={() => handleStepChange(index)}
          className={cn(
            'size-1.5 rounded-full bg-fill-tertiary-active transition-all duration-300',

            {
              'w-6 bg-surface-inverse': selectedIndex === index,
            }
          )}
          aria-label={`Slide ${index + 1}`}
        />
      ))}
    </div>
  );
};
