import type { Dispatch, FC, SetStateAction } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { ToggleSettingsIcon } from '@repo/icons/toggle-settings';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

import { CommandInput } from '@/components/command';
import { useDeleteAllMemories } from '@/hooks/memory';

interface ManageMemoriesActionsProps {
  sortOrder: string;
  setSortOrder: Dispatch<SetStateAction<string>>;
}

export const ManageMemoriesActions: FC<ManageMemoriesActionsProps> = ({
  sortOrder,
  setSortOrder,
}) => {
  const { mutate: deleteMemories } = useDeleteAllMemories();

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="max-w-[320px] flex-1">
        <CommandInput placeholder="Search memories" className="py-2 pl-0" />
      </div>

      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="ring-0" asChild>
            <Button variant="icon-ghost" size="sm" aria-label="Sort memories">
              <ToggleSettingsIcon className="size-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[180px]">
            <p className="px-2.5 py-2 text-label-sm text-tertiary">Sort by</p>
            <DropdownMenuRadioGroup
              value={sortOrder}
              onValueChange={(value) => setSortOrder(value)}
            >
              <DropdownMenuRadioItem.Root value="newest">
                <span className="text-label-md text-primary">Newest first</span>
                <DropdownMenuRadioItem.End>
                  <CheckIcon className="size-4 text-primary" />
                </DropdownMenuRadioItem.End>
              </DropdownMenuRadioItem.Root>
              <DropdownMenuRadioItem.Root value="oldest">
                <span className="text-label-md text-primary">Oldest first</span>
                <DropdownMenuRadioItem.End>
                  <CheckIcon className="size-4 text-primary" />
                </DropdownMenuRadioItem.End>
              </DropdownMenuRadioItem.Root>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger className="ring-0" asChild>
            <Button variant="icon-ghost" size="sm" aria-label="More options">
              <MoreHorizontalIcon className="size-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className="text-label-md text-critical"
              onClick={() => deleteMemories()}
            >
              Delete all memories
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
