'use client';

import type { FC } from 'react';
import type { MiniAppViewMode } from '../mini-app-page/mini-app-page.types';

import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@repo/ui/sheet';
import { Suspense } from 'react';
import { MiniAppFormProvider } from '@/contexts/mini-apps/mini-app-form-provider';

import { MiniAppProvider } from '@/contexts/mini-apps/mini-app-provider';
import { MiniAppBreadcrumb } from '../common/mini-app-breadcrumb';
import { MiniAppContent } from '../common/mini-app-content';
import { MiniAppFormSubmissionWrapper } from '../common/mini-app-form-submission-wrapper';
import { MiniAppSeoContent } from '../common/mini-app-seo-content';
import { MiniAppPageSkeleton } from '../common/mini-app-skeleton';
import { useMiniAppSheet } from './use-mini-app-sheet';

interface MiniAppSheetProps {
  slug: string;
  miniAppViewMode: MiniAppViewMode;
}

export const MiniAppSheet: FC<MiniAppSheetProps> = ({
  slug,
  miniAppViewMode,
}) => {
  const { isOpen, handleOpenChange } = useMiniAppSheet({ slug });

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="bottom"
        className="mx-auto flex h-[calc(100dvh-56px)] w-screen flex-col gap-0 rounded-t-3xl rounded-b-none bg-primary p-0 tablet:gap-4 tablet:p-6 desktop-sm:w-[calc(100dvw-48px)] desktop-sm:p-12 desktop:w-[calc(100dvw-112px)] desktop:max-w-[1328px]"
        data-lenis-prevent
      >
        <SheetTitle className="sr-only">{slug}</SheetTitle>
        <SheetDescription className="sr-only">{slug} App</SheetDescription>
        <Suspense
          fallback={<MiniAppPageSkeleton miniAppViewMode={miniAppViewMode} />}
        >
          <MiniAppProvider slug={slug} miniAppViewMode={miniAppViewMode}>
            <MiniAppFormProvider>
              <SheetHeader className="h-fit flex-row items-center justify-between gap-4 p-4 tablet:mb-4 tablet:gap-8 tablet:border-none tablet:p-0">
                <MiniAppBreadcrumb handleClose={handleOpenChange} />
                <SheetClose asChild className="mt-0!">
                  <Button
                    variant="secondary"
                    size="xs"
                    shape="pill"
                    className="tablet:px-3"
                  >
                    <span className="hidden text-label-sm font-medium text-primary tablet:block">
                      Close
                    </span>
                    <XIcon className="size-4" />
                  </Button>
                </SheetClose>
              </SheetHeader>
              <div className="scrollbar-none flex h-full flex-col gap-8 overflow-y-auto p-4 tablet:p-0">
                <MiniAppFormSubmissionWrapper className="flex w-full flex-col items-start gap-6">
                  <MiniAppContent />
                </MiniAppFormSubmissionWrapper>
                <MiniAppSeoContent miniAppViewMode={miniAppViewMode} />
              </div>
            </MiniAppFormProvider>
          </MiniAppProvider>
        </Suspense>
      </SheetContent>
    </Sheet>
  );
};
