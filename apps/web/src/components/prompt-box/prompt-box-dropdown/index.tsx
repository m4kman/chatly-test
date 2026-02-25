import type { FC } from 'react';
import { ConnectorsIcon } from '@repo/icons/connectors-icon';

import { GlobeStarIcon } from '@repo/icons/globe-star-icon';
import { PlusIcon } from '@repo/icons/plus';
import { UploadIcon } from '@repo/icons/upload-icon';
import { buttonVariants } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { Switch } from '@repo/ui/switch';
import { useIsClient } from 'usehooks-ts';

export interface PromptBoxDropdownProps {
  openFilePicker: () => void;
  setIsWebSearch: (isWebSearch: boolean) => void;
  isWebSearch: boolean;
}

export const PromptBoxDropdown: FC<PromptBoxDropdownProps> = ({
  openFilePicker,
  setIsWebSearch,
  isWebSearch,
}) => {
  const isClient = useIsClient();

  if (!isClient) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'flex size-8 items-center justify-center rounded-full p-0 ring-0',
          buttonVariants({
            variant: 'icon-secondary',
            shape: 'pill',
            size: 'icon-sm',
          })
        )}
      >
        <PlusIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="flex w-[214px] flex-col gap-1 rounded-2xl border border-primary bg-surface-variant p-2 shadow-sm"
        side="bottom"
        align="start"
      >
        <DropdownMenuItem
          className="flex w-full items-center gap-2 px-2.5 py-2 text-label-md text-primary"
          onClick={openFilePicker}
        >
          <UploadIcon className="size-[18px] stroke-[1.8]! text-secondary" />
          Upload file
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-label-md text-primary"
          onClick={() => setIsWebSearch(!isWebSearch)}
        >
          <div className="flex items-center gap-2">
            <GlobeStarIcon className="size-[18px] stroke-[1.4] text-secondary" />
            Web search
          </div>
          <Switch checked={isWebSearch} onCheckedChange={setIsWebSearch} />
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-label-md data-disabled:text-primary"
          disabled
        >
          <div className="flex items-center gap-2">
            <ConnectorsIcon className="size-[18px] stroke-[1.4] text-secondary" />
            Connectors
          </div>
          <div className="rounded-md bg-fill-secondary px-1.5 text-label-xs font-semibold text-brand">
            Soon
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
