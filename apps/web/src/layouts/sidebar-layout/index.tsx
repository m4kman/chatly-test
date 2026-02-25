'use client';

import type { PropsWithChildren } from '@repo/types/common';

import type { FC } from 'react';
import { DOM_ELEMENT_IDS } from '@repo/constants/dom';
import { cn } from '@repo/ui/cn';
import { Captcha } from '@/components/captcha';
import { DropzoneProvider } from '@/contexts/dropzone-context';
import { UserbackProvider } from '@/contexts/userback-context';
import { AppDownloadModal } from '@/features/app-download-modal';
import { Navbar } from '@/layouts/sidebar-layout/navbar';

import { MobileAppDownloadBanner } from './mobile-download-app-banner';
import { HistoryDeleteDialog } from './sidebar/sidebar-body/sidebar-body-content/history-delete-dialog';
import { useSidebarLayout } from './use-sidebar-layout';

export const SidebarLayout: FC<PropsWithChildren> = ({ children }) => {
  const {
    isOpen,
    isSourcesPanelOpen,
    isBannerVisible,
    iosLink,
    androidLink,
    showTurnstile,
  } = useSidebarLayout();

  return (
    <>
      <UserbackProvider>
        <div
          className="scrollbar-minimal flex h-dvh flex-1 flex-col overflow-x-hidden overflow-y-auto"
          id={DOM_ELEMENT_IDS.APP_LAYOUT}
        >
          <Navbar />
          <MobileAppDownloadBanner />
          <HistoryDeleteDialog />

          <main
            className={cn(
              'flex h-(--navbar-adjusted-height) flex-1 transition-all duration-150 desktop-sm:ml-(--sidebar-collapsed-width)',
              {
                'mt-(--global-banner-height-mobile) h-[calc(100dvh-calc(var(--global-banner-height-mobile)+var(--navbar-height)))] tablet:mt-(--global-banner-height-tablet) tablet:h-[calc(100dvh-calc(var(--global-banner-height-tablet)+var(--navbar-height)))] laptop:mt-(--global-banner-height) laptop:h-[calc(100dvh-calc(var(--global-banner-height)+var(--navbar-height)))]':
                  isBannerVisible,
                'desktop-sm:ml-(--sidebar-expanded-width)': isOpen,
                'desktop-sm:mr-(--sources-panel-width)': isSourcesPanelOpen,
              }
            )}
          >
            <DropzoneProvider>{children}</DropzoneProvider>
          </main>

          <AppDownloadModal iosLink={iosLink} androidLink={androidLink} />
        </div>
      </UserbackProvider>
      {showTurnstile && <Captcha />}
    </>
  );
};
