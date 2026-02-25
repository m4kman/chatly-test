import type { FC } from 'react';

import { InfoIcon } from '@repo/icons/info';
import { StarIcon } from '@repo/icons/star-icon';

interface CreditBalanceRowProps {
  totalBalance: string;
}

export const CreditBalanceRow: FC<CreditBalanceRowProps> = ({
  totalBalance,
}) => {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-1.5">
        <span className="text-body-sm text-secondary">
          Total credit balance
        </span>
        <InfoIcon className="size-4 text-secondary" />
      </div>

      <div className="flex items-center gap-1">
        <StarIcon />
        <span className="text-body-sm font-medium text-tertiary">
          {totalBalance} credits
        </span>
      </div>
    </div>
  );
};
