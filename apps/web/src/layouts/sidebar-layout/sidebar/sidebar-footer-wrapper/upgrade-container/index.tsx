import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { cn } from '@repo/ui/cn';

import { UpgradeCTA } from './upgrade-cta';
import { useUpgradeContainer } from './use-upgrade-container';

export const UpgradeContainer: FC = () => {
  const { handleClick, isSidebarOpen, openMobile } = useUpgradeContainer();
  return (
    <div
      className={cn(
        'relative flex w-full flex-col gap-3 overflow-hidden rounded-2xl border border-primary p-3 transition-all duration-200 ease-linear',
        {
          'bg-surface-variant shadow-sm': isSidebarOpen,
          'w-[231px]': openMobile,
          'mx-auto size-8 border-none bg-transparent p-0': !isSidebarOpen,
        }
      )}
    >
      <div
        className={cn('flex flex-col items-start gap-1', {
          hidden: !isSidebarOpen,
        })}
      >
        <p className="truncate text-body-sm font-medium whitespace-nowrap text-primary">
          <span className="capitalize">{clientEnv.NEXT_PUBLIC_APP_NAME}</span>{' '}
          Plus
        </p>
        <p className="truncate text-label-sm whitespace-nowrap text-tertiary">
          Supercharge your productivity with
        </p>
        <p className="truncate text-label-sm whitespace-nowrap text-tertiary">
          <span className="capitalize">{clientEnv.NEXT_PUBLIC_APP_NAME}</span>{' '}
          Pro
        </p>
      </div>

      <UpgradeCTA handleClick={handleClick} isSidebarOpen={isSidebarOpen} />
      <div
        className={cn(
          'absolute -bottom-4 -left-4 h-[83px] w-[110px] -rotate-45 rounded-full bg-[linear-gradient(278deg,#007BFF_0%,#D7A4EB_100%)] blur-3xl',
          {
            hidden: !isSidebarOpen,
          }
        )}
      />
    </div>
  );
};
