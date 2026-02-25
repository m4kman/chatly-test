import type { PropsWithClassName } from '@repo/types/common';
import type { FC, MouseEvent } from 'react';

import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useCallback } from 'react';

interface SettingsFooterProps extends PropsWithClassName {
  enabled: boolean;
  onCancel: () => void;
  onSave?: () => void;
  submitType?: boolean;
  isLoading?: boolean;
}

export const SettingsFooter: FC<SettingsFooterProps> = ({
  enabled,
  onCancel,
  onSave,
  submitType = false,
  className,
  isLoading = false,
}) => {
  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      if (!submitType) return;

      e.stopPropagation();
      onSave?.();
    },
    [submitType, onSave]
  );

  return (
    <div
      className={cn(
        'flex justify-end gap-2 border-t border-primary pt-4 pr-6 pl-5',
        className
      )}
    >
      <Button
        variant="secondary"
        size="md"
        onClick={onCancel}
        disabled={isLoading}
      >
        Cancel
      </Button>
      <Button
        variant="primary"
        size="md"
        disabled={!enabled || isLoading}
        type={submitType ? 'submit' : 'button'}
        onClick={handleClick}
      >
        {isLoading ? 'Saving...' : 'Save'}
      </Button>
    </div>
  );
};
