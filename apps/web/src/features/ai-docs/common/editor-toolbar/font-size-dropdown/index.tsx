import type { FC } from 'react';
import { MinusIcon } from '@repo/icons/minus';
import { PlusIcon } from '@repo/icons/plus';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

import { Input } from '@/components/input';

import { FONT_SIZES } from './font-size-dropdown.constants';
import { getNumberFromPxString } from './font-size-dropdown.utils';
import { useFontSizeDropdown } from './use-font-size-dropdown';

export const FontSizeDropdown: FC = () => {
  const { fontSize, handleSizeChangeInput, handleFontSizeChange } =
    useFontSizeDropdown();
  return (
    <DropdownMenu>
      <div className="flex items-center gap-1">
        <Button
          variant="icon-ghost"
          size="icon-xs"
          className="size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]"
          onClick={() =>
            handleFontSizeChange(`${getNumberFromPxString(fontSize) - 1}`)
          }
          disabled={getNumberFromPxString(fontSize) === 1}
        >
          <MinusIcon />
        </Button>
        <DropdownMenuTrigger
          className="flex h-[30px] w-12 items-center gap-1.5 rounded-xl border border-primary px-3 py-2 font-medium text-primary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill"
          asChild
        >
          <Input
            size="sm"
            type="number"
            min={1}
            max={400}
            className="[appearance:textfield] text-center text-label-sm font-normal text-tertiary [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0"
            value={fontSize.replace('px', '')}
            onChange={handleSizeChangeInput}
          />
        </DropdownMenuTrigger>
        <Button
          variant="icon-ghost"
          size="icon-xs"
          className="size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]"
          onClick={() =>
            handleFontSizeChange(`${getNumberFromPxString(fontSize) + 1}px`)
          }
          disabled={getNumberFromPxString(fontSize) >= 400}
        >
          <PlusIcon />
        </Button>
      </div>
      <DropdownMenuContent
        align="start"
        side="bottom"
        className="w-16 gap-2.5 p-2"
      >
        {FONT_SIZES.map((size) => (
          <DropdownMenuItem
            key={size}
            className="py1.5 flex w-full items-center gap-2 px-2"
            onClick={() => handleFontSizeChange(`${size}px`)}
          >
            {size}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
