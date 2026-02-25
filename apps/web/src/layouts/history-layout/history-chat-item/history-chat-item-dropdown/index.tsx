import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';

import { CheckIcon } from '@repo/icons/check';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { TrashIcon } from '@repo/icons/trash';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import Link from 'next/link';
import { FEATURE_ROUTES } from '@/constants/sidebar';
import { FEATURE_ID_TO_FEATURE_LIST } from '@/types/chat-history';

import { useHistoryChatItemDropdown } from './use-history-chat-item-dropdown';

interface HistoryChatItemDropdownProps {
  chatId: string;
  chatFeatureId: number;
  toggleId: (id: string) => void;
}

export const HistoryChatItemDropdown = ({
  chatId,
  chatFeatureId,
  toggleId,
}: HistoryChatItemDropdownProps) => {
  const { isLaptop, onSelect, onDelete } = useHistoryChatItemDropdown(toggleId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        onClick={(e) => e.stopPropagation()}
        size="sm"
        className={cn(
          '!focus-visible:ring-2 !focus-visible:ring-offset-2 !focus-visible:ring-secondary !focus-visible:bg-fill-tertiary aspect-square size-fit text-primary opacity-0 ring-0 group-hover:opacity-100 hover:bg-fill-tertiary data-[active=true]:bg-fill-tertiary data-[state=open]:bg-fill-tertiary data-[state=open]:opacity-100',
          {
            'opacity-100': !isLaptop,
          }
        )}
      >
        <MoreHorizontalIcon className="rotate-90 stroke-[1.4]!" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[184px]"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem asChild>
          <Link
            href={`${FEATURE_ROUTES[FEATURE_ID_TO_FEATURE_LIST[chatFeatureId]]}/${chatId}`}
            target="_blank"
            onClick={(e) => e.stopPropagation()}
          >
            <ArrowUpRightIcon className="size-[18px]" />
            <span className="text-label-md">Open chat</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onSelect(chatId)}>
          <CheckIcon className="size-[18px]" />
          <span className="text-label-md">Select</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={onDelete(chatId)}
          className="hover:bg-fill-hover"
        >
          <TrashIcon className="size-[18px] text-critical" />
          <span className="text-label-md text-critical">Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
