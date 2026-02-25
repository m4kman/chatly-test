import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { useCallback } from 'react';

import { useAlignmentDropdown } from './use-alignment-dropdown';

export const AlignmentDropdown: FC = () => {
  const { alignment, alignmentOptions, trackAlignmentHandler } =
    useAlignmentDropdown();

  const getIcon = useCallback(() => {
    const Icon = alignmentOptions.find(
      ({ value }) => value === alignment
    )?.icon;
    return Icon ? (
      <Icon className="size-4.5 stroke-[1.2px] text-primary" />
    ) : null;
  }, [alignment, alignmentOptions]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex w-fit items-center gap-0.5 px-1 py-1.5 font-medium text-primary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill"
        asChild
      >
        <Button variant="icon-ghost" size="none" className="h-7.5">
          {getIcon()}
          <DropdownMenuIcon animate={false} className="size-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="center"
        side="bottom"
        className="flex items-center gap-2.5 rounded-xl border border-primary shadow-sm"
      >
        {alignmentOptions.map(({ value, icon: Icon, onClick, active }) => (
          <DropdownMenuItem
            key={value}
            className="flex w-full items-center gap-2"
            asChild
          >
            <Button
              variant="icon-ghost"
              size="xs"
              className="size-7.5 rounded-[10px] px-1.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
              active={active}
              onClick={() => trackAlignmentHandler(value, onClick)}
            >
              <Icon />
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
