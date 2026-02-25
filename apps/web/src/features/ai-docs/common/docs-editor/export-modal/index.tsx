import type { FC } from 'react';
import { CheckIcon } from '@repo/icons/check';
import { DownloadIcon } from '@repo/icons/download';
import { LoaderIcon } from '@repo/icons/loader';
import { Button } from '@repo/ui/button';
import { Dialog, DialogContent } from '@repo/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';

import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';

import { FILE_TYPES } from './export-modal.constants';
import { useExportModal } from './use-export-modal';

export const ExportModal: FC = () => {
  const {
    isOpen,
    closeDialog,
    fileTypeOption,
    setFileTypeOption,
    handleExport,
    isDownloading,
  } = useExportModal();

  return (
    <Dialog open={isOpen} onOpenChange={closeDialog}>
      <DialogContent className="flex w-[95vw] flex-col items-start justify-center gap-4 rounded-2xl border border-primary bg-surface-variant p-5 shadow-sm tablet:w-full">
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Export"
          description="Export"
        />
        <p className="text-label-md text-secondary">File type</p>
        <DropdownMenu>
          <DropdownMenuTrigger size="md" className="w-full">
            <div className="flex w-full items-center gap-2">
              <fileTypeOption.Icon className="size-4 shrink-0" />
              {fileTypeOption.label}
            </div>
            <DropdownMenuIcon className="stroke-1" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="flex w-(--radix-dropdown-menu-trigger-width) flex-col gap-2">
            {FILE_TYPES.map((option) => (
              <DropdownMenuCheckboxItem.Root
                key={option.value}
                className="flex w-full items-center gap-2"
                onClick={() => setFileTypeOption(option)}
                checked={fileTypeOption.value === option.value}
              >
                <option.Icon className="size-4 shrink-0" />
                {option.label}
                <DropdownMenuCheckboxItem.End>
                  <CheckIcon className="size-4" />
                </DropdownMenuCheckboxItem.End>
              </DropdownMenuCheckboxItem.Root>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="primary"
          shape="pill"
          size="md"
          className="w-full"
          onClick={handleExport}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <LoaderIcon className="size-4 animate-spin" />
          ) : (
            <>
              <DownloadIcon /> Download
            </>
          )}{' '}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
