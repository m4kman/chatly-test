import type { FC } from 'react';
import { InfoIcon } from '@repo/icons/info';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@repo/ui/tooltip';
import { formatCompactNumber } from '@repo/utils/numbers';

interface TokenDetailsTooltipProps {
  subscriptionCredits: number;
  topupCredits: number;
  totalCredits: number;
}
export const TokenDetailsTooltip: FC<TokenDetailsTooltipProps> = ({
  subscriptionCredits,
  topupCredits,
  totalCredits,
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <InfoIcon className="size-3 stroke-[1.3px] text-tertiary" />
        </TooltipTrigger>
        <TooltipContent
          size="sm"
          className="w-[240px] rounded-xl border border-primary bg-surface p-3"
        >
          <div className="flex w-full flex-1 shrink-0 flex-col gap-2">
            <p className="text-label-sm font-medium text-primary">Details:</p>
            <div className="flex flex-col gap-2 px-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-label-sm text-secondary">
                  Subscription credits:
                </span>
                <span className="text-label-sm font-medium text-primary">
                  {formatCompactNumber(subscriptionCredits)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-label-sm text-secondary">
                  TopUp credits:
                </span>
                <span className="text-label-sm font-medium text-primary">
                  {formatCompactNumber(topupCredits)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-label-sm text-secondary">
                  Total credits:
                </span>
                <span className="text-label-sm font-medium text-primary">
                  {formatCompactNumber(totalCredits)}
                </span>
              </div>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
