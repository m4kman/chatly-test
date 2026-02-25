'use client';

import type { FC } from 'react';
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@repo/ui/sheet';

import { SourcesTabs } from '../sources-panel/sources-tabs';

import { useSourcesBottomSheet } from './use-sources-bottom-sheet';

export const SourcesBottomSheet: FC = () => {
  const { isOpen, sources, toggle, showSourcesBottomSheet } =
    useSourcesBottomSheet();

  if (!showSourcesBottomSheet) return null;

  return (
    <Sheet open={isOpen} onOpenChange={toggle}>
      <SheetContent
        side="bottom"
        className="flex size-full h-[90dvh] flex-col gap-4 rounded-t-2xl border-none bg-primary p-0 pb-5"
      >
        <SheetHeader className="flex h-16 flex-row items-center justify-between border-x-0 border-t-0 border-b border-b-secondary-disabled p-4 text-left">
          <SheetTitle className="text-body-lg font-medium text-primary">
            Web Sources
          </SheetTitle>
          <SheetCloseButton />
        </SheetHeader>
        <SourcesTabs sources={sources} />
      </SheetContent>
    </Sheet>
  );
};
