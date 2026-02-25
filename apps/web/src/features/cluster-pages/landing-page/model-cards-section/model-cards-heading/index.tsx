import type { FC } from 'react';

import type { ModelCardsSection } from '@/types/strapi/cluster-pages/cluster-page-components';

export const ModelCardsHeading: FC<
  Pick<ModelCardsSection, 'title' | 'subtitle'>
> = ({ title, subtitle }) => {
  return (
    <div className="flex w-full flex-col items-center gap-2 tablet:w-[640px] tablet:gap-4 laptop:w-[840px]">
      <h2 className="text-center text-heading-lg font-semibold text-primary tablet:text-heading-2xl laptop:text-heading-xl">
        {title}
      </h2>
      <p className="text-center text-body-xs text-secondary tablet:text-body-sm laptop:text-body-lg">
        {subtitle}
      </p>
    </div>
  );
};
