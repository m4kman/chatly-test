import type { Dispatch, FC, SetStateAction } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

import { ProBanner } from '@/components/pro-banner';

interface TopBarDropdownProps {
  shouldShowProTag: boolean;
  handleBackgroundRemove: () => Promise<void>;
  handleUpscale: () => Promise<void>;
  isUpscalable: boolean;
  isBackgroundRemovable: boolean;
  handleAdjustClick: () => void;
  isTopBarDropdownOpen: boolean;
  isOnlyMobile: boolean;
  setIsTopBarDropdownOpen: Dispatch<SetStateAction<boolean>>;
}

export const TopBarDropdown: FC<TopBarDropdownProps> = ({
  shouldShowProTag,
  handleBackgroundRemove,
  handleUpscale,
  isUpscalable,
  isBackgroundRemovable,
  handleAdjustClick,
  isTopBarDropdownOpen,
  isOnlyMobile,
  setIsTopBarDropdownOpen,
}) => {
  return (
    <DropdownMenu
      open={isTopBarDropdownOpen && isOnlyMobile}
      onOpenChange={setIsTopBarDropdownOpen}
    >
      <DropdownMenuTrigger
        className="h-9 rounded-full border-secondary px-3 py-2 ring-0 tablet:hidden"
        asChild
      >
        <Button variant="outline" shape="pill" size="sm">
          Edit
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="flex w-[196px] flex-col gap-0.5 p-2">
        <button
          type="button"
          className="flex justify-between gap-3 px-2.5 py-2"
          onClick={() => {
            handleAdjustClick();
            setIsTopBarDropdownOpen(false);
          }}
        >
          <span className="text-label-md text-primary">Adjust Image</span>
          {shouldShowProTag && <ProBanner />}
        </button>
        <button
          type="button"
          className="flex items-center justify-between gap-3 px-2.5 py-2"
          onClick={() => {
            handleUpscale();
            setIsTopBarDropdownOpen(false);
          }}
          disabled={!isUpscalable}
        >
          <span
            className={cn('text-label-md text-primary', {
              'text-disabled': !isUpscalable,
            })}
          >
            Enhance Image
          </span>
          {shouldShowProTag && <ProBanner />}
        </button>
        <button
          type="button"
          className="flex items-center justify-between gap-3 px-2.5 py-2"
          onClick={() => {
            handleBackgroundRemove();
            setIsTopBarDropdownOpen(false);
          }}
          disabled={!isBackgroundRemovable}
        >
          <span className="text-start text-label-md text-primary">
            Remove Background
          </span>
          {shouldShowProTag && <ProBanner />}
        </button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
