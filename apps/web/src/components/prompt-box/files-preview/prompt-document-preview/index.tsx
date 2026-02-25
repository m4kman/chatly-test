import type { FC } from 'react';
import { FileIcon } from '@repo/icons/file';
import { LoaderIcon } from '@repo/icons/loader';
import { PDFIcon } from '@repo/icons/pdf-icon';
import { WithTooltip } from '@repo/ui/tooltip';
import { getFileTypeLabel } from '@repo/utils/file';
import { useMemo } from 'react';

interface PromptDocumentPreviewProps {
  type: string;
  name: string;
  isUploading?: boolean;
}

export const PromptDocumentPreview: FC<PromptDocumentPreviewProps> = ({
  type,
  name,
  isUploading = false,
}) => {
  const icon = useMemo(() => {
    if (isUploading) {
      return (
        <LoaderIcon className="size-3 shrink-0 animate-spin text-primary" />
      );
    }

    return type === 'application/pdf' ? (
      <PDFIcon className="size-5 shrink-0 text-[#ff5688]" />
    ) : (
      <FileIcon className="size-5 shrink-0 text-[#1A73E8]" />
    );
  }, [isUploading, type]);

  return (
    <WithTooltip
      content={name}
      tooltipContentProps={{
        className: 'max-w-[228px] line-clamp-4',
      }}
    >
      <div className="flex h-20 w-[228px] flex-col gap-2 rounded-[20px] border border-secondary bg-fill-secondary p-4">
        <h3 className="w-full truncate text-body-sm font-normal whitespace-nowrap text-primary">
          {name}
        </h3>
        <div className="flex items-center gap-1">
          {icon}
          <p className="w-full truncate text-label-xs whitespace-normal text-secondary uppercase">
            {getFileTypeLabel(type)}
          </p>
        </div>
      </div>
    </WithTooltip>
  );
};
