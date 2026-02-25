'use client';

import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { CrossIcon } from '@repo/icons/cross';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { MenuIcon } from '@repo/icons/menu';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { useState } from 'react';

import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';
import { MobileNavbarMenuItem } from './mobile-navbar-menu-item';

export const MobileNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const clusterPagesHeaderConfig = useRemoteConfigStoreContext(
    (state) => state.clusterPagesHeaderConfig
  );

  return (
    <>
      <div className="flex size-full flex-col overflow-hidden px-4">
        <div className="flex items-center justify-between">
          <Link
            href={ABSOLUTE_ROUTES.ROOT}
            className="flex items-center gap-1.5 text-fixed dark:text-primary"
            prefetch
          >
            <LogoWithText className="h-6 w-20" />
          </Link>
          <Button
            variant="none"
            size="icon-md"
            className="w-fit dark:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <CrossIcon /> : <MenuIcon />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-100 flex min-h-0 flex-col bg-primary px-6">
          <nav className="flex flex-1 flex-col gap-2 overflow-y-auto pb-4">
            {clusterPagesHeaderConfig.navbar.map((navItem) => {
              return (
                <MobileNavbarMenuItem
                  key={navItem.name}
                  navItem={navItem}
                  clusterPagesHeaderConfig={clusterPagesHeaderConfig}
                  onCloseMobileNavItem={() => setIsMenuOpen(false)}
                />
              );
            })}
          </nav>
          <div className="sticky bottom-0 w-full bg-primary py-4">
            <div className="my-auto flex w-full gap-2 text-center text-body-sm leading-6 font-medium text-inverse-fixed desktop-sm:text-body-md">
              <Button
                variant="primary"
                size="md"
                className="w-full rounded-xl border-primary"
                asChild
                onClick={() => {
                  setAnalyticsTermInSessionStorage(
                    ANALYTICS_SESSION_STORAGE_KEYS.SIGN_UP_CTA,
                    'Launch App'
                  );
                }}
              >
                <Link prefetch href={ABSOLUTE_ROUTES.ROOT}>
                  Launch App
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
