import type { FC, RefObject } from 'react';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import {
  Popover,
  PopoverAnchor,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
} from '@repo/ui/popover';

import { usePromptBoxSettingsTooltip } from './use-prompt-box-settings-tooltip';

interface PromptBoxSettingsToolTipProps {
  title: string;
  description: string;
  virtualRef: RefObject<HTMLElement>;
}

export const PromptBoxSettingsTooltip: FC<PromptBoxSettingsToolTipProps> = ({
  virtualRef,
  title,
  description,
}) => {
  const { open, setOpenTooltip, showOnboarding } =
    usePromptBoxSettingsTooltip();

  if (!showOnboarding) return null;

  return (
    <Popover open={open} onOpenChange={setOpenTooltip}>
      <PopoverAnchor virtualRef={virtualRef} />
      <PopoverContent
        className="relative flex max-h-[104px] w-[298px] flex-col items-start justify-center gap-2 bg-surface-inverse p-4"
        side="top"
        sideOffset={9}
        align="end"
        avoidCollisions
        onOpenAutoFocus={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <div className="flex w-full justify-between gap-2">
          <div className="flex items-center gap-2">
            <h1 className="text-body-md font-medium text-inverse">{title}</h1>
          </div>
          <PopoverClose asChild>
            <Button variant="ghost" className="hover:bg-inherit" size="icon-sm">
              <XIcon className="size-4 text-tertiary" />
              <span className="sr-only">Close</span>
            </Button>
          </PopoverClose>
        </div>
        <p className="text-body-xs text-inverse">{description}</p>
        <div className="absolute inset-x-0 right-5 bottom-0 flex justify-center">
          <PopoverArrow className="fill-surface-inverse" />
        </div>
      </PopoverContent>
    </Popover>
  );
};
