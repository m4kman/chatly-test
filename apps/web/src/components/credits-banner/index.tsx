import type { FC } from 'react';
import { AsteriskIcon } from '@repo/icons/asterisk';

interface CreditsBannerProps {
  creditCount: number;
}

export const CreditsBanner: FC<CreditsBannerProps> = ({ creditCount }) => (
  <div className="flex items-center gap-[2px] rounded-md bg-fill-secondary px-1 text-center text-label-xs font-normal text-secondary">
    <AsteriskIcon className="text-secondary" />
    {creditCount}
  </div>
);
