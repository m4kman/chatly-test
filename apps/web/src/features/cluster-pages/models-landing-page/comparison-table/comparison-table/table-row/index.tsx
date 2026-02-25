import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { CrossIcon } from '@repo/icons/cross';

import { TableCell } from '../table-cell';

interface TableRowProps {
  title: string;
  values: boolean[];
}

export const TableRow: FC<TableRowProps> = ({ title, values }) => {
  return (
    <div className="flex w-full items-center justify-between border-b border-primary">
      <p className="text-body-xs text-primary laptop:text-body-md desktop:text-body-lg">
        {title}
      </p>
      <div className="flex items-center justify-end">
        {values.map((value, index) => (
          // eslint-disable-next-line react/no-array-index-key -- Boolean values in comparison table have no unique identifiers, position is semantically meaningful
          <TableCell key={`${title}-value-${index}`}>
            {value ? (
              <CheckIcon className="size-5 text-success" />
            ) : (
              <CrossIcon className="size-5 text-warning" />
            )}
          </TableCell>
        ))}
      </div>
    </div>
  );
};
