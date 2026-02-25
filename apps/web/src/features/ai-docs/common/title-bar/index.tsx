import type { FC, PropsWithChildren } from 'react';
import { DocIcon } from '@repo/icons/doc-icon';
import { DownloadIcon } from '@repo/icons/download';

import { Button } from '@repo/ui/button';
import { RevisionsDropdown } from './revisions-dropdown';
import { useTitleBar } from './use-title-bar';

export const TitleBar: FC<PropsWithChildren> = ({ children }) => {
  const {
    isClient,
    isDesktopSmall,
    openDialog,
    handleDoubleClick,
    isUpdatingTitle,
    title,
    setTitle,
    handleKeyDown,
    iconToShow,
    inputRef,
    setIsUpdatingTitle,
  } = useTitleBar();

  if (!isClient) return null;

  return (
    <div className="flex w-full items-center justify-between pl-4">
      <div className="ml-1 flex items-center gap-2">
        <DocIcon className="size-4.5 shrink-0" />
        {!isUpdatingTitle ? (
          <h3
            className="w-fit max-w-[403px] shrink-0 truncate rounded-md px-2 py-1 text-label-md font-medium whitespace-nowrap text-primary hover:bg-fill-elevated-hover"
            onDoubleClick={handleDoubleClick}
          >
            {title}
          </h3>
        ) : (
          <input
            type="text"
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsUpdatingTitle(false)}
            className="w-[403px] shrink-0 truncate rounded-md border border-primary bg-inherit px-2 py-1 text-label-md font-medium whitespace-nowrap text-primary outline-none"
          />
        )}
        {iconToShow}
      </div>
      <div className="flex items-center gap-2">
        <RevisionsDropdown />
        <Button
          shape="pill"
          size={isDesktopSmall ? 'xs' : 'icon-md'}
          variant={isDesktopSmall ? 'brand-tonal' : 'icon-ghost'}
          onClick={openDialog}
        >
          <DownloadIcon />
          <span className="hidden desktop-sm:block">Export</span>
        </Button>
        {children}
      </div>
    </div>
  );
};
