import type { FC } from 'react';

import type { ComparisionTable } from '@/types/strapi/cluster-pages/cluster-page-components';

import { TableCell } from './table-cell';
import { ComparisonTableHeader } from './table-header';
import { TableSection } from './table-section';

export const ComparisonTable: FC<
  Pick<ComparisionTable, 'columns' | 'sections'>
> = ({ columns, sections }) => {
  return (
    <div className="flex w-full flex-col items-center justify-start gap-3 laptop:w-[864px] desktop:w-[1184px]">
      <ComparisonTableHeader columns={columns} />
      <div className="flex w-full flex-col items-center justify-center py-2">
        <div className="flex w-full items-center justify-between border-b border-primary">
          <p className="text-body-xs laptop:text-body-lg">Price</p>
          <div className="flex w-full items-center justify-end">
            {columns.map(({ price, priceDuration, id }) => (
              <TableCell key={id}>
                <p className="text-body-sm font-medium text-primary laptop:text-heading-xs">
                  {price}{' '}
                  {priceDuration && (
                    <span className="text-label-xs text-secondary laptop:text-body-xs">
                      /{priceDuration}
                    </span>
                  )}
                </p>
              </TableCell>
            ))}
          </div>
        </div>
      </div>
      {sections.map(({ heading, rows, id }) => (
        <TableSection key={heading} id={id} heading={heading} rows={rows} />
      ))}
    </div>
  );
};
