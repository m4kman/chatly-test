import type { FC } from 'react';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { LogoWithText } from '@repo/icons/logo-with-text';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Button } from '@repo/ui/button';
import Link from 'next/link';

import { setAnalyticsTermInSessionStorage } from '@/utils/analytic-events/cta';
import { DesktopNavbarMenuItem } from './desktop-navbar-menu-item';

export const DesktopNavbar: FC = () => {
  const clusterPagesHeaderConfig = useRemoteConfigStoreContext(
    (state) => state.clusterPagesHeaderConfig
  );

  return (
    <div className="flex w-full justify-between">
      <div className="flex items-center gap-4">
        <Link
          href={ABSOLUTE_ROUTES.ROOT}
          className="flex items-center gap-1.5 text-fixed dark:text-primary"
          prefetch
        >
          <LogoWithText className="h-5 w-20" />
        </Link>
        <div className="flex items-center gap-2">
          {clusterPagesHeaderConfig.navbar.map((navItem) => {
            return (
              <DesktopNavbarMenuItem
                key={navItem.name}
                navItem={navItem}
                clusterPagesHeaderConfig={clusterPagesHeaderConfig}
              />
            );
          })}
        </div>
      </div>
      <div className="my-auto flex gap-2 text-center text-body-sm leading-6 font-medium text-inverse-fixed desktop-sm:text-body-md">
        <Button
          variant="primary"
          size="md"
          className="rounded-xl border-primary"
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
  );
};
