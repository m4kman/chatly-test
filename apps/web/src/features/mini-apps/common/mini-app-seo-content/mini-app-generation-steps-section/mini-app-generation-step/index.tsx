import type { FC } from 'react';
import type { MiniAppGenerationStep as MiniAppGenerationStepType } from '@/types/strapi/mini-apps';

import Image from 'next/image';

export const MiniAppGenerationStep: FC<MiniAppGenerationStepType> = ({
  title,
  description,
  image,
}) => {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="aspect-343/212 w-full rounded-2xl border border-primary bg-surface p-3">
        <div className="relative size-full overflow-hidden rounded-xl">
          <Image src={image.url} alt={title} fill className="object-cover" />
        </div>
      </div>
      <div className="flex flex-col items-start gap-1">
        <h3 className="text-body-md font-medium text-primary">{title}</h3>
        <p className="text-body-sm text-secondary">{description}</p>
      </div>
    </div>
  );
};
