import type { FC } from 'react';
import { BorderIcon } from '@repo/icons/border-icon';
import { buttonVariants } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { Popover, PopoverContent, PopoverTrigger } from '@repo/ui/popover';
import { useCallback, useState } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import {
  SessionAction,
  SessionDetailKey,
} from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const TableMenu: FC = () => {
  const [rowIndex, setRowIndex] = useState<number | null>(null);
  const [columnIndex, setColumnIndex] = useState<number | null>(null);

  const { editor } = useDocsEditorContext();
  const { trackAction, trackDetail } = useDocsChatContext();

  const onClickTableCell = useCallback(
    (row: number, column: number) => {
      if (!editor) return;
      editor.commands.insertTable({
        rows: row + 1,
        cols: column + 1,
        withHeaderRow: true,
      });
      trackAction(SessionAction.TABLE_INSERT);
      trackDetail(SessionDetailKey.TABLE_SIZE, `${row + 1}x${column + 1}`);
    },
    [editor, trackAction, trackDetail]
  );

  const handleMouseEnter = useCallback((row: number, column: number) => {
    setRowIndex(row);
    setColumnIndex(column);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRowIndex(null);
    setColumnIndex(null);
  }, []);

  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({
          variant: 'icon-ghost',
          size: 'icon-xs',
          className: 'size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]',
        })}
      >
        <BorderIcon />
      </PopoverTrigger>
      <PopoverContent className="flex w-[304px] flex-col items-start justify-center gap-0.5 bg-surface-elevated">
        <p className="p-2 pb-1 text-label-md font-medium text-tertiary">
          Insert Table
        </p>
        <div className="flex flex-col items-center justify-center gap-1.5 px-2">
          {Array.from({ length: 5 }).map((_, row) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={`table-row-${row}`}
              className="flex items-center justify-center gap-1.5"
            >
              {Array.from({ length: 7 }).map((__, column) => (
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                <div
                  // eslint-disable-next-line react/no-array-index-key -- Static grid cells
                  key={`table-cell-${row}-${column}`}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => handleMouseEnter(row, column)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => onClickTableCell(row, column)}
                  className={cn(
                    'size-8 cursor-pointer rounded-[4px] bg-fill-secondary-hover',
                    {
                      'bg-fill-brand-secondary':
                        columnIndex !== null &&
                        rowIndex !== null &&
                        column <= columnIndex &&
                        row <= rowIndex,
                    }
                  )}
                />
              ))}
            </div>
          ))}
        </div>
        <p className="w-full p-2 text-center text-label-md font-medium text-tertiary">
          {rowIndex !== null ? rowIndex + 1 : 0} x{' '}
          {columnIndex !== null ? columnIndex + 1 : 0}
        </p>
      </PopoverContent>
    </Popover>
  );
};
