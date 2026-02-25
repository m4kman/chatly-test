'use client';

import type { FC } from 'react';
import type { MiniAppViewMode } from './mini-app-page.types';
import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';

import { ArrowLeftIcon } from '@repo/icons/arrow-left';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { Suspense, useEffect } from 'react';
import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { MiniAppFormProvider } from '@/contexts/mini-apps/mini-app-form-provider';

import { MiniAppProvider } from '@/contexts/mini-apps/mini-app-provider';
import { MiniAppBreadcrumb } from '../common/mini-app-breadcrumb';
import { MiniAppContent } from '../common/mini-app-content';
import { MiniAppFormSubmissionWrapper } from '../common/mini-app-form-submission-wrapper';
import { MiniAppSeoContent } from '../common/mini-app-seo-content';
import { MiniAppPageSkeleton } from '../common/mini-app-skeleton';

interface MiniAppPageProps {
  slug: string;
  miniAppViewMode: MiniAppViewMode;
}

export const MiniAppPage: FC<MiniAppPageProps> = ({
  slug,
  miniAppViewMode,
}) => {
  useEffect(() => {
    sessionStorage.removeItem(
      SESSION_STORAGE_KEYS.MINI_APP_SHEET_OPENED_FROM_LIST
    );
  }, []);
  return (
    <Suspense
      fallback={<MiniAppPageSkeleton miniAppViewMode={miniAppViewMode} />}
    >
      <MiniAppProvider slug={slug} miniAppViewMode={miniAppViewMode}>
        <MiniAppFormProvider>
          <main className="flex flex-col items-start gap-8 pt-4 tablet:pt-8">
            <div className="flex w-full flex-col items-start gap-8">
              <div className="flex w-full px-4 tablet:px-6 xl:px-[248px]">
                <div className="mx-auto flex size-full max-w-[1168px] flex-1 flex-col items-start gap-4">
                  {miniAppViewMode === MINI_APP_VIEW_MODE.PAGE && (
                    <Button asChild size="xs" shape="pill" variant="secondary">
                      <Link href="/apps">
                        <ArrowLeftIcon className="size-4" />
                        Back
                      </Link>
                    </Button>
                  )}
                  <MiniAppBreadcrumb />
                  <MiniAppFormSubmissionWrapper className="flex size-full flex-1 flex-col items-start gap-6">
                    <MiniAppContent />
                  </MiniAppFormSubmissionWrapper>
                </div>
              </div>
              <MiniAppSeoContent miniAppViewMode={miniAppViewMode} />
            </div>
          </main>
        </MiniAppFormProvider>
      </MiniAppProvider>
    </Suspense>
  );
};
