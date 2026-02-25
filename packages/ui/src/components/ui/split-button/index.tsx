'use client';

import type { SplitButtonProps } from './split-button.interface';
import { XIcon } from '@repo/icons/x';

import { cn } from '@repo/ui/cn';
import { Button } from '../button';
import { Separator } from '../separator';

export const SplitButton = ({
  ref,
  startSlot,
  endSlot,
  mainButtonProps,
  secondaryButtonProps,
  className,
  defaultMainButton = 'Button',
  defaultSecondaryButton = <XIcon />,
  separatorProps,
}: SplitButtonProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  const mainBtn = startSlot ?? (
    <Button className="rounded-r-none" {...mainButtonProps}>
      {defaultMainButton}
    </Button>
  );

  const secondaryBtn = endSlot ?? (
    <Button size="icon-md" className="rounded-l-none" {...secondaryButtonProps}>
      {defaultSecondaryButton}
    </Button>
  );

  return (
    <div ref={ref} className={cn('inline-flex items-center', className)}>
      {mainBtn}

      {secondaryBtn && (
        <>
          <Separator orientation="vertical" {...separatorProps} />
          {secondaryBtn}
        </>
      )}
    </div>
  );
};

SplitButton.displayName = 'SplitButton';
