'use client';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/dialog';

import { SourcesTabs } from '../sources-panel/sources-tabs';

import { useSourcesDialog } from './use-sources-dialog';

export const SourcesDialog: FC = () => {
  const { isOpen, sources, toggle, showSourcesDialog, isLandingPage } =
    useSourcesDialog();

  if (!showSourcesDialog) return null;

  return (
    <Dialog open={isOpen} onOpenChange={toggle}>
      <DialogContent
        showOverlay
        className={cn(
          'flex size-full max-h-[75dvh] max-w-[calc(100%-32px)] flex-col rounded-2xl border-none bg-primary ring-0 tablet:max-w-[484px] xl:max-h-[600px]',
          {
            'max-h-[calc(75dvh-var(--landing-page-navbar-height))]':
              isLandingPage,
          }
        )}
      >
        <DialogHeader className="flex h-14 shrink-0 items-center justify-between border-b-secondary-disabled ps-4 pr-3">
          <DialogTitle className="text-label-md font-medium text-primary">
            Web Sources
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-4 pt-4"
        >
          <SourcesTabs sources={sources} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
