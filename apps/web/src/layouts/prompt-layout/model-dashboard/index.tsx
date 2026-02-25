import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { useModelDashboard } from './use-model-dashboard';

export const ModelDashboard: FC = () => {
  const {
    model,
    description,
    hasLongDescription,
    shouldShowFullDescription,
    toggleFullDescription,
  } = useModelDashboard();

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 tablet:h-fit">
      <div className="flex max-w-[547px] flex-col items-center justify-center gap-4">
        <div className="relative size-[34px] rounded-full border border-secondary">
          <Image
            src={getCDNUrl(model?.image ?? '')}
            alt={model?.name ?? ''}
            fill
            className="rounded-full object-center"
          />
        </div>
        <h1 className="text-center text-heading-xs font-medium text-primary tablet:text-heading-sm">
          {model?.cdgeDisplayName ?? model?.name}
        </h1>
      </div>
      <div className="max-w-[547px] text-center text-body-sm text-secondary tablet:text-body-md">
        <p>
          {description}
          <Button
            variant="ghost"
            onClick={toggleFullDescription}
            className="ml-1 inline-flex h-fit cursor-pointer p-0 text-body-xs font-medium text-primary hover:bg-transparent focus-visible:bg-transparent active:bg-transparent tablet:text-body-sm"
          >
            {hasLongDescription &&
              (shouldShowFullDescription ? 'show less' : 'show more')}
          </Button>
        </p>
      </div>
    </div>
  );
};
