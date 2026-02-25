import type { FC } from 'react';

import type { RevisionsDropdownItemProps } from '../revisions-dropdown.types';

import { CheckIcon } from '@repo/icons/check';
import { cn } from '@repo/ui/cn';
import { useRevisionsDropdownItem } from './use-revisions-dropdown-item';

export const RevisionsDropdownItem: FC<RevisionsDropdownItemProps> = ({
  revisionId,
  title,
  changeLog,
  isCurrentRevision,
  onSelect,
}) => {
  const {
    isEditable,
    setIsEditable,
    editableTitle,
    setEditableTitle,
    inputRef,
    handleClick,
    handleDoubleClick,
    handleKeyDown,
  } = useRevisionsDropdownItem({
    revisionId,
    title,
    onSelect,
  });

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      role="button"
      tabIndex={0}
      className={cn(
        'flex w-[304px] cursor-pointer items-center gap-2 rounded-2xl p-2 pl-4 transition duration-0 hover:bg-fill-variant-hover active:bg-fill-variant-hover',
        {
          'bg-fill-variant-hover': isCurrentRevision,
        }
      )}
      onDoubleClick={handleDoubleClick}
      onClick={handleClick}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-0.5 overflow-hidden">
        <input
          ref={inputRef}
          className={cn(
            'h-5 w-full rounded-sm border-none bg-inherit pl-0 text-left text-label-md font-normal text-ellipsis text-primary ring-inset focus:ring-1 focus:ring-brand-hover focus:outline-none',
            {
              hidden: !isEditable,
              block: isEditable,
            }
          )}
          value={editableTitle}
          onChange={(e) => setEditableTitle(e.target.value)}
          onBlur={() => setIsEditable(false)}
          onKeyDown={handleKeyDown}
          onMouseDown={(e) => e.stopPropagation()}
        />
        <p
          className={cn(
            'w-full truncate pl-0 text-label-md font-normal text-primary',
            {
              hidden: isEditable,
              block: !isEditable,
            }
          )}
        >
          {title}
        </p>
        <p
          className="line-clamp-1 text-label-sm text-secondary"
          title={changeLog}
        >
          {changeLog}
        </p>
      </div>
      <div
        className={cn('size-[38px] shrink-0 p-[10px]', {
          invisible: !isCurrentRevision,
          block: isCurrentRevision,
        })}
      >
        <CheckIcon className="size-4 stroke-[1.5px] text-primary" />
      </div>
    </div>
  );
};
