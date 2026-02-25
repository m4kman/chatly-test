import type { FC, RefObject } from 'react';
import type { PromptBoxSettingsProps } from '../prompt-box-settings.types';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useFormLabelContext } from '@repo/ui/form';
import {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
} from '@repo/ui/popover';

export const PromptBoxSettingsPopover: FC<PromptBoxSettingsProps> = ({
  settingsOpen,
  setSettingsOpen,
  title,
  children,
  className,
}) => {
  const formLabelRef = useFormLabelContext();

  return (
    <Popover open={settingsOpen} onOpenChange={setSettingsOpen}>
      <PopoverAnchor virtualRef={formLabelRef as RefObject<HTMLLabelElement>} />
      <PopoverContent
        className={cn(
          'flex h-[368px] w-[496px] flex-col gap-5 border-none px-5 pt-4 pb-5',
          className
        )}
        side="top"
        sideOffset={20}
        avoidCollisions
        align="center"
      >
        <div className="flex w-full items-center justify-between">
          <h2 className="text-body-md font-medium text-primary">{title}</h2>

          <PopoverClose asChild>
            <Button variant="ghost" size="icon-sm">
              <XIcon className="size-4 text-primary" />
            </Button>
          </PopoverClose>
        </div>
        {children}
      </PopoverContent>
    </Popover>
  );
};
