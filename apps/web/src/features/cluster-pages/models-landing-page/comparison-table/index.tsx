import type { FC } from 'react';

import type { ComparisionTable } from '@/types/strapi/cluster-pages/cluster-page-components';

import { ComparisonTable } from './comparison-table';

export const ComparisonTableSection: FC<ComparisionTable> = ({
  title,
  subtitle,
  columns,
  sections,
}) => {
  return (
    <div className="hidden flex-col items-center justify-center gap-16 px-10 py-20 tablet:flex laptop:p-20 desktop:p-32">
      <div className="flex w-[600px] flex-col items-center gap-3 desktop:w-[846px]">
        <p className="text-center text-heading-2xl font-semibold text-primary laptop:text-heading-xl">
          {title}
        </p>
        <p className="text-center text-body-sm text-secondary laptop:text-body-lg">
          {subtitle}
        </p>
      </div>
      <ComparisonTable columns={columns} sections={sections} />
    </div>
  );
};
