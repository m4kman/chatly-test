import type { FC } from 'react';
import { MarginIcon } from '@repo/icons/margin-icon';
import { buttonVariants } from '@repo/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@repo/ui/popover';

import { useMarginMenu } from './use-margin-menu';
import { MARGIN_SIDES } from './use-margin.types';

export const MarginMenu: FC = () => {
  const { margin, handleMarginChange } = useMarginMenu();

  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({
          variant: 'icon-ghost',
          size: 'icon-xs',
          className: 'size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]',
        })}
      >
        <MarginIcon />
      </PopoverTrigger>

      <PopoverContent className="flex w-[575px] flex-col items-start justify-center gap-0.5 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
        <p className="p-2 pb-1 text-label-md font-medium text-tertiary">
          Margin
        </p>

        <div className="grid w-full grid-cols-2 gap-1.5 gap-x-6 px-2">
          {MARGIN_SIDES.map((side) => (
            <div
              key={side}
              className="flex flex-col items-start justify-center gap-1.5"
            >
              <p className="text-label-md font-medium text-secondary capitalize">
                {side}
              </p>
              <div className="flex w-full items-center justify-between gap-2.5">
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.25}
                  value={margin[side]}
                  onChange={(e) =>
                    handleMarginChange(Number(e.target.value), side)
                  }
                  className="h-0.5 w-[calc(100%-45px)] cursor-pointer appearance-none rounded-full bg-fill-tertiary"
                />
                <p className="text-label-md font-medium text-secondary">
                  {margin[side]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
