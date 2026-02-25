'use client';

import type { FC } from 'react';
import { FeatureList } from '@repo/constants/features';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { PencilIcon } from '@repo/icons/pencil';
import { PinIcon } from '@repo/icons/pin';
import { TrashIcon } from '@repo/icons/trash';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import Image from 'next/image';

import { useChatItem } from './use-chat-item';

interface ChatItemProps {
  chatId: string;
  title: string;
  group: string;
  isPinned: boolean;
  feature: FeatureList;
  thumbnail?: string;
}

export const ChatItem: FC<ChatItemProps> = ({
  chatId,
  title,
  group,
  isPinned,
  feature,
  thumbnail,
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
    isCurrentChat,
  } = useChatItem({
    title,
    chatId,
    group,
    isPinned,
    feature,
  });

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      role="button"
      tabIndex={0}
      title={title}
      className={cn(
        'group relative flex h-11 w-full items-center justify-center overflow-hidden rounded-xl px-2 transition duration-0 hover:cursor-pointer hover:bg-fill-variant-hover focus-within:hover:bg-fill-variant-hover active:bg-fill-variant-hover has-data-[state=open]:bg-fill-variant-hover',
        {
          'bg-fill-variant-hover': isCurrentChat,
          'h-[54px]': feature === FeatureList.AI_DOCS,
        }
      )}
      onDoubleClick={handleDoubleClick}
      onClick={handleClick}
    >
      {feature === FeatureList.AI_DOCS &&
        (thumbnail ? (
          <div className="mr-2 h-[38px] w-[26px] overflow-hidden rounded-md border border-primary bg-surface">
            <Image
              src={thumbnail}
              alt="AI Docs Thumbnail"
              width={24}
              height={36}
              className="object-contain object-center"
            />
          </div>
        ) : (
          <div className="mr-2 h-[38px] w-[26px] overflow-hidden rounded-md border border-primary bg-surface" />
        ))}
      <input
        ref={inputRef}
        className={cn(
          'mx-auto h-6 w-full border-none bg-inherit pl-0 text-left text-body-sm font-normal text-ellipsis text-primary ring-inset focus:ring-1 focus:ring-brand-hover focus:outline-hidden',
          {
            hidden: !isEditable,
            block: isEditable,
          }
        )}
        value={editableTitle}
        onChange={(e) => setEditableTitle(e.target.value)}
        onBlur={() => setIsEditable(false)}
        onKeyDown={handleKeyDown}
      />

      <div
        className={cn(
          'relative mx-auto line-clamp-1 h-5 w-full truncate border-none bg-transparent pl-0 text-left text-body-sm font-normal text-primary ring-inset',
          {
            hidden: isEditable,
            block: !isEditable,
          }
        )}
      >
        {title}
        <div
          className={cn(
            'absolute inset-0 left-auto h-full w-6 rounded-lg from-65% to-transparent group-focus-within:hidden group-hover:w-9',
            {
              hidden: dropdownOpen || isCurrentChat,
            }
          )}
        />
      </div>

      <div
        className={cn(
          'absolute top-0 right-0 flex h-full items-center justify-center px-2 group-hover:visible tablet:invisible',
          {
            'visible flex items-center justify-center tablet:visible':
              dropdownOpen,
            'invisible group-hover:invisible': isEditable,
          }
        )}
      >
        <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
          <DropdownMenuTrigger
            className="size-fit gap-2 bg-inherit p-2 text-body-md ring-0 duration-0 group-hover:ring-0 hover:bg-fill-secondary-hover hover:ring-0 focus-visible:bg-fill-hover focus-visible:ring-0 data-[state=open]:bg-fill-secondary-hover data-[state=open]:ring-0"
            size="sm"
          >
            <MoreHorizontalIcon className="size-4 shrink-0 text-primary" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            size="sm"
            className="w-[240px] gap-2 px-2 text-primary"
            align="end"
          >
            <DropdownMenuItem className="p-2" onClick={handleRename}>
              <PencilIcon className="mr-2 size-[18px]" />
              <span className="text-body-md">Rename</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="p-2" onClick={handlePin}>
              <PinIcon className="mr-2 size-[18px]" />
              <span className="text-body-md">
                {group === 'Pinned' ? 'Unpin' : 'Pin'}
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="p-2 text-critical"
              onClick={handleDelete}
            >
              <div className="flex flex-row items-center gap-1">
                <TrashIcon className="mr-2 size-[18px]" />
                <span className="text-body-md">Delete</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
