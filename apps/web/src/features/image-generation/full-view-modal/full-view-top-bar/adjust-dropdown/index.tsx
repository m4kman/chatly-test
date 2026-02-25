import type { FC } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { ImageAdjustmentSchemaType } from '@/schemas/image-adjustment';
import { Button } from '@repo/ui/button';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { useIsOnlyMobile } from '@/hooks/media-query';

import { ProBannerWrapper } from '../pro-banner-wrapper';

import { AdjustDropdownContent } from './adjust-dropdown-content';

interface AdjustDropdownProps {
  shouldShowProTag: boolean;
  isAdjustDropdownOpen: boolean;
  formHook: UseFormReturn<ImageAdjustmentSchemaType>;
  onUndo: () => void;
  canUndo: boolean;
  onCreateCheckpoint: () => void;
  handleAdjustClick: () => void;
}

export const AdjustDropdown: FC<AdjustDropdownProps> = ({
  shouldShowProTag,
  isAdjustDropdownOpen,
  formHook,
  handleAdjustClick,
  onUndo,
  canUndo,
  onCreateCheckpoint,
}) => {
  const isOnlyMobile = useIsOnlyMobile();
  return (
    <DropdownMenu
      open={isAdjustDropdownOpen && !isOnlyMobile}
      onOpenChange={handleAdjustClick}
    >
      <ProBannerWrapper shouldShowProTag={shouldShowProTag}>
        <DropdownMenuTrigger
          className="h-9 w-fit rounded-full p-0 ring-0 data-[state=open]:bg-fill-tertiary"
          onClick={handleAdjustClick}
          asChild
        >
          <Button
            variant="outline"
            size="sm"
            shape="pill"
            className="h-9 gap-1.5 px-3 py-2 text-primary"
          >
            Adjust
          </Button>
        </DropdownMenuTrigger>
      </ProBannerWrapper>
      <DropdownMenuContent className="flex w-[312px] flex-col gap-4 p-4">
        <AdjustDropdownContent
          handleAdjustClick={handleAdjustClick}
          formHook={formHook}
          onUndo={onUndo}
          canUndo={canUndo}
          onCreateCheckpoint={onCreateCheckpoint}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
