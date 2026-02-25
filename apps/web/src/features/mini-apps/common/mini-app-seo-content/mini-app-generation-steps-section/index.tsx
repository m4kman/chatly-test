import type { PropsWithClassName } from '@repo/types/common';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppGenerationStep } from './mini-app-generation-step';

export const MiniAppGenerationStepsSection: FC<PropsWithClassName> = ({
  className,
}) => {
  const { appGenerationStepsSection } = useMiniAppContext();
  if (
    !appGenerationStepsSection ||
    appGenerationStepsSection.generationSteps.length === 0
  )
    return null;

  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[1168px] flex-col items-start gap-6 laptop:gap-4',
        className
      )}
    >
      <h2 className="text-heading-xs font-medium text-primary">
        {appGenerationStepsSection.title}
      </h2>
      <div className="grid w-full grid-cols-1 gap-8 laptop:grid-cols-3">
        {appGenerationStepsSection.generationSteps.map((step) => (
          <MiniAppGenerationStep key={step.id} {...step} />
        ))}
      </div>
    </div>
  );
};
