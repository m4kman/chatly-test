'use client';

import type { FC } from 'react';
import { CrownIcon } from '@repo/icons/crown';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

interface UpgradeCTAProps {
  handleClick: () => void;
  isSidebarOpen: boolean;
}

export const UpgradeCTA: FC<UpgradeCTAProps> = ({
  handleClick,
  isSidebarOpen,
}) => {
  return (
    <Button
      type="button"
      size={isSidebarOpen ? 'sm' : 'icon-sm'}
      variant="brand"
      shape="pill"
      className={cn('w-8 cursor-pointer', {
        'w-full': isSidebarOpen,
      })}
      asChild
      onClick={handleClick}
    >
      <div className="flex w-full flex-row items-center gap-2">
        <CrownIcon
          className={cn('block size-4 shrink-0 text-inverse-fixed', {
            hidden: isSidebarOpen,
          })}
        />
        {isSidebarOpen && 'Upgrade'}
      </div>
    </Button>
  );
};
