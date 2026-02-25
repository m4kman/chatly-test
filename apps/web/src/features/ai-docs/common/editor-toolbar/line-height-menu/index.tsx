import type { FC } from 'react';
import { LineHeightIcon } from '@repo/icons/line-height-icon';
import { buttonVariants } from '@repo/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@repo/ui/popover';
import { useState } from 'react';

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const LineHeightMenu: FC = () => {
  const { editor } = useDocsEditorContext();
  const { trackDetail } = useDocsChatContext();
  const getCurrentLineHeight = () => {
    if (!editor) return null;
    const { state } = editor;
    const { $from } = state.selection;
    const node = $from.parent;

    return node?.attrs.lineHeight;
  };
  const [lineHeight, setLineHeight] = useState<string>(
    () => getCurrentLineHeight() ?? '1.5'
  );

  const handleLineHeightChange = (value: string) => {
    setLineHeight(value);
    editor?.commands.setLineHeight(value);
    trackDetail(SessionDetailKey.LINE_HEIGHT, Number(value));
  };

  return (
    <Popover>
      <PopoverTrigger
        className={buttonVariants({
          variant: 'icon-ghost',
          size: 'icon-xs',
          className: 'size-[30px] [&>svg]:size-[18px] [&>svg]:stroke-[1.2px]',
        })}
      >
        <LineHeightIcon />
      </PopoverTrigger>
      <PopoverContent className="flex w-[224px] flex-col items-center justify-center gap-0.5 rounded-2xl border border-primary bg-surface-elevated p-2 shadow-sm">
        <div className="flex w-full flex-col items-start justify-center gap-2 px-2">
          <p className="p-2 pb-1 text-label-md font-medium text-tertiary">
            Line height
          </p>
          <div className="flex w-full items-center justify-between gap-2.5">
            <input
              type="range"
              min={1.5}
              max={3}
              step={0.01}
              value={lineHeight}
              onChange={(e) => {
                handleLineHeightChange(e.target.value);
              }}
              className="h-0.5 w-[calc(100%-45px)] cursor-pointer appearance-none rounded-full"
            />
            <p className="text-label-md font-medium text-secondary">
              {lineHeight}
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
