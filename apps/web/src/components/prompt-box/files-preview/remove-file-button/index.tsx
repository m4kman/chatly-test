import type { FC } from 'react';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

interface RemoveFileButtonProps {
  removeFile: () => void;
  isUploading?: boolean;
}

export const RemoveFileButton: FC<RemoveFileButtonProps> = ({
  removeFile,
  isUploading = false,
}) => {
  return (
    <Button
      onClick={removeFile}
      variant="icon-secondary"
      size="icon-xs"
      shape="pill"
      className={cn(
        'absolute top-2 right-2 flex group-hover/attachment:flex laptop:hidden',
        {
          'laptop:flex': isUploading,
        }
      )}
    >
      <XIcon className="stroke-[1.5]! text-primary" />
      <span className="sr-only">Remove file</span>
    </Button>
  );
};
