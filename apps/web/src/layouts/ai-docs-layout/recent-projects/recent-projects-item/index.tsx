'use client';

import type { FeatureList } from '@repo/constants/features';
import type { FC } from 'react';
import { MoreVerticalIcon } from '@repo/icons/more-vertical';
import { PencilIcon } from '@repo/icons/pencil';
import { PinIcon } from '@repo/icons/pin';
import { TrashIcon } from '@repo/icons/trash';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { Skeleton } from '@repo/ui/skeleton';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import Image from 'next/image';
import { useState } from 'react';
import { useRecentProjectItem } from './use-recent-project-item';

dayjs.extend(relativeTime);

interface RecentProjectItemProps {
  chatId: string;
  title: string;
  group: string;
  isPinned: boolean;
  feature: FeatureList;
  thumbnail?: string;
  updatedAt: Date | string;
}

export const RecentProjectItem: FC<RecentProjectItemProps> = ({
  chatId,
  title,
  group,
  isPinned,
  feature,
  thumbnail,
  updatedAt,
}) => {
  const {
    isEditable,
    setIsEditable,
    editableTitle,
    setEditableTitle,
    handleClick,
    handleDoubleClick,
    handlePin,
    handleKeyDown,
    inputRef,
    dropdownOpen,
    setDropdownOpen,
    handleRename,
    handleDelete,
  } = useRecentProjectItem({
    title,
    chatId,
    group,
    isPinned,
    feature,
  });

  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      className="group relative flex h-[163px] w-[214px] shrink-0 flex-col gap-y-2 overflow-hidden rounded-2xl border-[1.5px] border-primary bg-surface p-2 transition-all"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <div className="relative h-[108px] w-full overflow-hidden rounded-[4px] border border-primary bg-fill-secondary">
        {isPinned && (
          <div className="absolute top-1 right-1 z-10 size-6 rounded-full bg-surface p-1">
            <PinIcon className="size-full text-primary" />
          </div>
        )}
        {thumbnail ? (
          <>
            {!isImageLoaded && (
              <Skeleton className="absolute inset-0 z-20 size-full bg-fill-secondary" />
            )}
            <Image
              src={thumbnail}
              alt={title}
              fill
              className={cn(
                'overflow-hidden object-cover object-top transition-opacity duration-300',
                {
                  'opacity-0': !isImageLoaded,
                  'opacity-100': isImageLoaded,
                }
              )}
              onLoad={() => setIsImageLoaded(true)}
            />
          </>
        ) : (
          <div className="bg-fill-quaternary flex size-full items-center justify-center text-secondary">
            <div className="size-full overflow-hidden bg-fill-tertiary opacity-50" />
          </div>
        )}
      </div>

      <div className="flex w-full justify-between px-1">
        <div className="flex w-5/6 flex-col justify-between gap-y-0.5">
          {isEditable ? (
            <input
              ref={inputRef}
              className={cn(
                'mx-auto h-4 w-full rounded-sm border-none bg-inherit pl-0 text-left text-body-xs font-normal text-ellipsis text-primary ring-inset focus:ring-1 focus:ring-brand-hover focus:outline-none'
              )}
              value={editableTitle}
              onChange={(e) => setEditableTitle(e.target.value)}
              onBlur={() => setIsEditable(false)}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <span
              className="truncate text-body-xs font-medium text-primary"
              title={title}
            >
              {title}
            </span>
          )}

          <span className="truncate text-label-xs text-secondary">
            Edited {dayjs(updatedAt).fromNow()}
          </span>
        </div>

        <div
          onClick={(e) => e.stopPropagation()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button className="size-8 rounded-full p-2 text-body-md ring-0 duration-0 group-hover:ring-0 hover:bg-fill-secondary-hover hover:ring-0 focus-visible:bg-fill-hover focus-visible:ring-0 data-[state=open]:bg-fill-secondary-hover data-[state=open]:ring-0">
                <MoreVerticalIcon className="size-4 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              onCloseAutoFocus={(e) => {
                e.preventDefault();
              }}
              align="end"
              className="z-500 w-[166px]"
            >
              <DropdownMenuItem onClick={handlePin}>
                <PinIcon className="mr-2 size-4" />
                {isPinned ? 'Unpin' : 'Pin'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleRename}>
                <PencilIcon className="mr-2 size-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleDelete}
                className="text-critical focus:text-critical"
              >
                <TrashIcon className="mr-2 size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};
