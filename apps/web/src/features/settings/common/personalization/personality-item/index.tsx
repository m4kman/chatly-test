import type { FC } from 'react';
import { MoreHorizontalIcon } from '@repo/icons/more-horizontal';
import { PlusIcon } from '@repo/icons/plus';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

interface PersonalityItemProps {
  label?: string;
  isNew?: boolean;
  onClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isActive?: boolean;
  index: number;
}

export const PersonalityItem: FC<PersonalityItemProps> = ({
  label,
  onClick,
  onEdit,
  onDelete,
  isNew = false,
  isActive = false,
  index,
}) => {
  if (isNew) {
    return (
      <button
        type="button"
        className="flex h-14 items-center gap-2 rounded-2xl border border-primary py-3 pr-3 pl-4 hover:bg-fill-hover"
        onClick={onClick}
      >
        <PlusIcon className="stroke-[1.5px]" />
        <p className="text-label-md font-medium text-primary">
          Add new personality
        </p>
      </button>
    );
  }

  return (
    <div
      className={cn(
        'group relative flex h-14 items-center justify-between rounded-2xl border border-primary py-3 pr-3 pl-4 hover:border-primary-hover hover:bg-fill-hover',
        {
          'border-[1.5px] border-brand bg-fill-brand-secondary-disabled hover:border-brand hover:bg-fill-brand-secondary-disabled':
            isActive,
        }
      )}
    >
      <p className="text-left text-label-md font-medium text-primary">
        {label ?? `Personality ${index + 1}`}
      </p>
      <div className="group flex items-center gap-2">
        {!isActive && (
          <Button
            variant="tertiary"
            size="xs"
            shape="pill"
            className="group-hover:flex tablet:hidden"
            onClick={onClick}
          >
            Select
          </Button>
        )}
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
              shape="pill"
              aria-label="Personality options"
              className="transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100 tablet:opacity-0"
            >
              <MoreHorizontalIcon className="rotate-90" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuItem
              className="text-label-md text-primary"
              onClick={onEdit}
            >
              Edit personality
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-label-md text-critical"
              onClick={onDelete}
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
