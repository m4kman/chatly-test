import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { ChromeBrowserIcon } from '@repo/icons/browsers/chrome-browser';
import { EdgeBrowserIcon } from '@repo/icons/browsers/edge-browser';
import { FirefoxBrowserIcon } from '@repo/icons/browsers/firefox-browser';
import { OperaBrowserIcon } from '@repo/icons/browsers/opera-browser';
import { SafariBrowserIcon } from '@repo/icons/browsers/safari-browser';
import { AppStoreIcon } from '@repo/icons/platforms/app-store';
import { PlayStoreIcon } from '@repo/icons/platforms/play-store';
import { cn } from '@repo/ui/cn';
import * as React from 'react';

type AuthShowCaseAvailableOnProps = PropsWithClassName & {
  showPlatforms?: boolean;
};

export const AuthShowcaseAvailableOn: FC<AuthShowCaseAvailableOnProps> = ({
  className,
  showPlatforms = false,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4',
        className
      )}
    >
      <div className="text-2xl font-bold text-primary">Available On</div>
      <div className="flex items-center justify-center gap-6">
        <ChromeBrowserIcon />
        <SafariBrowserIcon />
        <OperaBrowserIcon />
        <FirefoxBrowserIcon />
        <EdgeBrowserIcon />
        {showPlatforms && (
          <>
            <AppStoreIcon />
            <PlayStoreIcon />
          </>
        )}
      </div>
    </div>
  );
};
