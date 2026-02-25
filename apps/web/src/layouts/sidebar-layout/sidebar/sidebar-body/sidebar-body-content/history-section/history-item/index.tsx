'use client';

import type { FC } from 'react';

import type { Chat } from '@/types/chat-history';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { PencilIcon } from '@repo/icons/pencil';
import { PinIcon } from '@repo/icons/pin';
import { PinFilledIcon } from '@repo/icons/pin-filled-icon';
import { TrashIcon } from '@repo/icons/trash';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

import { useHistoryItem } from './use-history-item';

interface HistoryItemProps {
  chat: Chat;
}

export const HistoryItem: FC<HistoryItemProps> = ({ chat }) => {
  const {
    isEditable,
    editableTitle,
    setEditableTitle,
    dropdownOpen,
    setDropdownOpen,
    inputRef,
    handleClick,
    handleDoubleClick,
    handleKeyDown,
    handleBlur,
    handleRename,
    handlePin,
    handleDelete,
    isCurrentChat,
  } = useHistoryItem({ chat });

  if (!chat.title) return null;

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      role="button"
      tabIndex={0}
      title={chat.title}
      className={cn(
        'group/history-item relative flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 hover:bg-fill-variant-hover has-data-[state=open]:bg-fill-variant-hover tablet:px-2 tablet:py-1.5',
        {
          'bg-fill-variant-active': isCurrentChat,
        }
      )}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      <input
        ref={inputRef}
        className={cn(
          'mx-auto h-6 w-full border-none bg-inherit pl-0 text-left text-label-md font-medium text-ellipsis text-primary ring-inset focus:ring-1 focus:ring-brand-hover focus:outline-none',
          {
            hidden: !isEditable,
            block: isEditable,
          }
        )}
        value={editableTitle}
        onChange={(e) => setEditableTitle(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />

      <p
        className={cn(
          'max-w-[190px] min-w-0 flex-1 truncate text-label-md text-primary',
          {
            hidden: isEditable,
            block: !isEditable,
          }
        )}
      >
        {chat.title}
      </p>

      <PinFilledIcon
        className={cn(
          'size-4 shrink-0 text-secondary group-hover/history-item:hidden',
          {
            'hidden!': dropdownOpen || isEditable || !chat.pinned,
          }
        )}
      />

      <div
        className={cn(
          'invisible absolute top-1/2 right-1 -translate-y-1/2 group-hover/history-item:visible',
          {
            'visible!': dropdownOpen,
            'invisible! group-hover/history-item:invisible!': isEditable,
          }
        )}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        role="button"
        tabIndex={0}
      >
        <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
          <DropdownMenuTrigger className="size-fit p-1 ring-0 duration-0 hover:bg-transparent data-[state=open]:bg-transparent">
            <MoreHorizontalIcon className="size-4 shrink-0 text-secondary" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[200px] gap-0.5 rounded-2xl border border-primary bg-surface-variant p-2 shadow-sm"
            align="start"
            side="bottom"
          >
            <DropdownMenuItem className="rounded-xl p-2" onClick={handleRename}>
              <PencilIcon className="mr-2 size-[18px]" />
              <span className="text-body-md">Rename</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl p-2" onClick={handlePin}>
              <PinIcon className="mr-2 size-[18px]" />
              <span className="text-body-md">
                {chat.pinned ? 'Unpin' : 'Pin'}
              </span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="rounded-xl p-2 text-critical"
              onClick={handleDelete}
            >
              <TrashIcon className="mr-2 size-[18px]" />
              <span className="text-body-md">Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
