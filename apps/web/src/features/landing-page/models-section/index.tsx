'use client';

import type { LandingPageModel } from '@repo/types/remote-config';
import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';

import { LandingPageModelItem } from './model';

interface ModelsSectionProps {
  models: LandingPageModel[];
}

export const ModelsSection: FC<ModelsSectionProps> = ({ models }) => {
  return (
    <div className="flex flex-col justify-center gap-11">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-center text-heading-md font-bold text-primary tablet:text-heading-lg laptop:text-heading-xl">
          {clientEnv.NEXT_PUBLIC_BRAND_NAME}, Your Everyday Productivity AI
          Agent
        </h2>
        <p className="text-center text-body-sm text-wrap text-tertiary tablet:text-body-md laptop:max-w-[860px] laptop:text-heading-xs">
          Research, writing, image creation, planning, coding - every workflow
          becomes faster and clearer when powered by top AI models inside
          {clientEnv.NEXT_PUBLIC_BRAND_NAME}’s AI agent.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 tablet:grid-cols-6">
        {models.map((model) => (
          <LandingPageModelItem key={model.name} {...model} />
        ))}
      </div>
    </div>
  );
};
