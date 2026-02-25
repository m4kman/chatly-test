import type { FC, RefObject } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { AspectRatioVisual } from '@repo/ui/blocks/aspect-ratio-visual-icon';
import { Button } from '@repo/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { ScrollArea } from '@repo/ui/scroll-area';

import { useAspectRatioSelection } from './use-aspect-ratio-section';

interface AspectRatioSelectionProps {
  aspectRatioRef?: RefObject<HTMLDivElement | null>;
}

export const AspectRatioSelection: FC<AspectRatioSelectionProps> = ({
  aspectRatioRef,
}) => {
  const {
    aspectRatios,
    currentAspectRatio,
    handleDropdownValueChange,
    isLaptop,
    isAspectRatioSelectionDropdownOpen,
    setIsAspectRatioSelectionDropdownOpen,
  } = useAspectRatioSelection();

  return (
    <DropdownMenu
      open={isAspectRatioSelectionDropdownOpen}
      onOpenChange={setIsAspectRatioSelectionDropdownOpen}
    >
      <DropdownMenuTrigger asChild className="bg-fill-secondary ring-0">
        <Button
          variant="secondary"
          size="xs"
          shape="pill"
          className="w-fit rounded-full"
        >
          <AspectRatioVisual
            stroke={1.5}
            aspectRatio={currentAspectRatio.value}
          />
          <span>{currentAspectRatio.value}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="flex max-h-[240px] w-[240px] flex-col items-center gap-1 overflow-y-auto rounded-2xl p-2"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <ScrollArea
          ref={aspectRatioRef}
          className="flex size-full flex-col gap-1"
          scrollHideDelay={0}
          type={isLaptop ? 'hover' : 'always'}
        >
          <DropdownMenuGroup className="flex w-full flex-col gap-0.5">
            <p className="p-2 text-label-sm font-medium text-tertiary">
              Aspect Ratio
            </p>
            {aspectRatios.map((aspectRatio) => (
              <DropdownMenuCheckboxItem.Root
                checked={aspectRatio.value === currentAspectRatio.value}
                key={aspectRatio.value}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDropdownValueChange(aspectRatio.value);
                }}
                className="flex w-full cursor-pointer justify-start gap-2 rounded-xl p-2"
                disabled={aspectRatio.isDisabled}
              >
                <AspectRatioVisual stroke={1} aspectRatio={aspectRatio.value} />
                <p className="text-label-md text-primary">
                  {aspectRatio.label} ({aspectRatio.value})
                </p>

                <DropdownMenuCheckboxItem.End>
                  <CheckIcon className="size-4.5 shrink-0" />
                </DropdownMenuCheckboxItem.End>
              </DropdownMenuCheckboxItem.Root>
            ))}
          </DropdownMenuGroup>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
