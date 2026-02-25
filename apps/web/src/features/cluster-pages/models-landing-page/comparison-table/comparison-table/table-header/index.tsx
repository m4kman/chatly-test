import type { FC } from 'react';
import type { ComparisionTable } from '@/types/strapi/cluster-pages/cluster-page-components';

import Image from 'next/image';

export const ComparisonTableHeader: FC<Pick<ComparisionTable, 'columns'>> = ({
  columns,
}) => {
  return (
    <div className="sticky top-(--landing-page-navbar-height) z-20 flex w-full items-center justify-end border-b border-primary bg-white pb-3">
      {columns.map(({ name, company, image }) => (
        <div
          key={name}
          className="flex w-[102px] flex-col items-center justify-center gap-2 tablet:gap-3 laptop:w-[132px] desktop:w-[166px]"
        >
          <div className="relative size-7 laptop:size-10">
            <Image src={image.url} alt={name} fill className="object-contain" />
          </div>
          <p className="text-body-sm font-semibold text-primary laptop:text-body-lg">
            {company}
          </p>
        </div>
      ))}
    </div>
  );
};
