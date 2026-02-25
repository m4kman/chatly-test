import type { FC } from 'react';
import type { PromptBoxSettingsProps } from '../prompt-box-settings.types';
import { cn } from '@repo/ui/cn';

import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@repo/ui/sheet';

export const PromptBoxSettingsSheet: FC<PromptBoxSettingsProps> = ({
  settingsOpen,
  setSettingsOpen,
  title,
  children,
  className,
}) => {
  return (
    <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
      <SheetContent
        side="bottom"
        className={cn(
          'h-[436px] w-full rounded-t-2xl border-none p-0',
          className
        )}
      >
        <SheetHeader className="flex h-16 w-full flex-row items-center justify-between border-b border-b-secondary p-4 text-left">
          <SheetTitle className="text-body-lg font-medium text-primary">
            {title}
          </SheetTitle>
          <SheetCloseButton />
        </SheetHeader>
        <div className="size-full max-h-[372px] p-4">{children}</div>
        <SheetDescription className="hidden" />
      </SheetContent>
    </Sheet>
  );
};
