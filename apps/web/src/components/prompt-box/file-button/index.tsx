import type { FC } from 'react';
import type { FileButtonProps } from './file-button.types';
import { PlusIcon } from '@repo/icons/plus';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import { WithTooltip } from '@repo/ui/tooltip';
import { useFileButton } from './use-file-button';

export const FileButton: FC<FileButtonProps> = ({
  loading,
  openFilePicker,
  currentPromptPreset,
  prompt,
  files,
}) => {
  const {
    shouldShowAnimation,
    fileButtonTooltipContent,
    disabled,
    openDisabledTooltip,
    setOpenDisabledTooltip,
    tooltipOnOpenChange,
    shouldDisableFileUploadForModel,
    handleAttachFileClick,
  } = useFileButton({
    currentPromptPreset,
    prompt,
    files,
    loading,
    openFilePicker,
  });

  return (
    <WithTooltip
      content={fileButtonTooltipContent}
      tooltipTriggerProps={{
        onTouchStart: () => setOpenDisabledTooltip(true),
        onTouchEnd: () => setOpenDisabledTooltip(false),
      }}
      tooltipProps={{
        open: shouldShowAnimation || openDisabledTooltip,
        onOpenChange: tooltipOnOpenChange,
      }}
      tooltipContentProps={{
        sideOffset: 3,
        side: 'bottom',
      }}
    >
      <Button
        variant="icon-secondary"
        size="icon-sm"
        shape="pill"
        onClick={handleAttachFileClick}
        onMouseEnter={() => setOpenDisabledTooltip(true)}
        onMouseLeave={() => setOpenDisabledTooltip(false)}
        type="button"
        className={cn({
          'bg-fill-brand-secondary-active text-brand hover:bg-fill-brand-secondary-hover':
            shouldShowAnimation && !shouldDisableFileUploadForModel,
        })}
        disabled={loading || disabled}
      >
        <PlusIcon className="size-5 stroke-[1.5px]" />
        <span className="sr-only">File Button</span>
      </Button>
    </WithTooltip>
  );
};
