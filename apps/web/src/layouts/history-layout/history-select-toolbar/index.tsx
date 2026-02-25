import type { FC } from 'react';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { Checkbox } from '@repo/ui/checkbox';
import { cn } from '@repo/ui/cn';

import { BulkDeleteDropdown } from './bulk-delete-dropdown';

interface HistorySelectToolbarProps {
  inSelectMode: boolean;
  chatLength: number;
  setInSelectMode: (value: boolean) => void;
  selectedIds: string[];
  onSelectAll: () => void;
  onClearAll: () => void;
  areChatsLoading: boolean;
  checkedState: boolean | 'indeterminate';
}

export const HistorySelectToolbar: FC<HistorySelectToolbarProps> = ({
  inSelectMode,
  chatLength,
  setInSelectMode,
  selectedIds,
  onSelectAll,
  onClearAll,
  areChatsLoading,
  checkedState,
}) => {
  return (
    <div
      className={cn('flex h-[50px] items-center gap-2 px-3 py-1', {
        'justify-between': inSelectMode,
      })}
    >
      {inSelectMode ? (
        <>
          <div className="flex gap-2">
            <Checkbox
              checked={checkedState}
              disabled={chatLength === 0}
              onCheckedChange={onSelectAll}
              onClick={(e) => e.stopPropagation()}
              className="mt-0.5"
            />

            <div className="space-y-0.5">
              <p className="text-label-md text-secondary">Select all</p>
              <p className="text-label-md text-tertiary">
                {selectedIds.length} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <BulkDeleteDropdown disabled={selectedIds.length === 0} />

            <Button
              size="sm"
              variant="secondary"
              shape="pill"
              onClick={onClearAll}
            >
              Cancel
              <XIcon className="stroke-[1.5]!" />
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-label-md text-primary">
            {`${chatLength} ${chatLength > 1 ? 'Chats' : 'Chat'}`}
          </p>
          <Button
            size="sm"
            variant="link-accent"
            className="px-0"
            disabled={chatLength === 0 || areChatsLoading}
            onClick={() => setInSelectMode(true)}
          >
            {areChatsLoading ? 'Loading...' : 'Select'}
          </Button>
        </>
      )}
    </div>
  );
};
