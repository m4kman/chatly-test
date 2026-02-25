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

import { useListDropdown } from './use-list-dropdown';

export const ListDropdown: FC = () => {
  const { listType, listTypes, trackListChangeHandler } = useListDropdown();

  const getIcon = useCallback(() => {
    const Icon = listTypes.find(({ value }) => value === listType)?.icon;
    return Icon ? (
      <Icon className="size-4.5 stroke-[1.2px] text-primary" />
    ) : null;
  }, [listType, listTypes]);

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
        className="flex items-center gap-2.5 rounded-xl border border-primary p-2 shadow-sm"
      >
        {listTypes.map(({ value, icon: Icon, onClick, active }) => (
          <DropdownMenuItem
            key={value}
            className="flex w-full items-center gap-2"
            asChild
          >
            <Button
              variant="icon-ghost"
              size="icon-xs"
              className="size-[30px] px-1.5 [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]"
              active={active}
              onClick={() => trackListChangeHandler(value, onClick)}
            >
              <Icon />
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
