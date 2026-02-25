import type { FC } from 'react';
import type { Memory } from '@/types/chat';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { useDialogStore } from '@repo/stores/dialog-store';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import dayjs from 'dayjs';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { CommandItem } from '@/components/command';
import { deleteMemory } from '@/services/chat';

interface MemoryItemProps {
  memory: Memory;
  showDropdownTrigger: boolean;
}

export const MemoryItem: FC<MemoryItemProps> = ({
  memory,
  showDropdownTrigger,
}) => {
  const closeDialogState = useDialogStore((state) => state.closeAll);
  const closeDialog = useCallback(() => {
    closeDialogState();
  }, [closeDialogState]);
  const router = useRouter();
  return (
    <CommandItem
      value={memory.memory}
      className="group relative flex w-full cursor-pointer items-start justify-between rounded-lg border-b border-primary px-1 py-4 last:border-b-0 hover:bg-surface"
      onSelect={() => {
        router.push(`${ABSOLUTE_ROUTES.CHAT}/${memory.metadata.chat_id}`);
        closeDialog();
      }}
    >
      <div className="flex flex-col gap-1">
        <span className="text-body-sm text-tertiary">
          {dayjs(memory.created_at).format('MMM D, YYYY')}
        </span>
        <p className="pr-10 text-body-sm text-primary">{memory.memory}</p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="w-fit rounded-full bg-inherit ring-0"
          asChild
          size="icon-md"
        >
          <Button
            variant="ghost-variant"
            size="icon-xs"
            type="button"
            aria-label="Memory options"
            className={cn(
              'absolute top-4 right-0 opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100',
              {
                'opacity-100': showDropdownTrigger,
              }
            )}
          >
            <MoreHorizontalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuItem className="text-label-md text-primary">
            Go to chat
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-label-md text-critical"
            onClick={() => deleteMemory(memory.id)}
          >
            Delete memory
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </CommandItem>
  );
};
