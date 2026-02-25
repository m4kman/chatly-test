import type { PropsWithChildren } from '@repo/types/common';
import type { RemoteConfigClientState } from '@repo/utils/remote-config/remote-config.types';
import type { FC } from 'react';
import { Suspense } from 'react';

import { SupportWidgetWrapper } from '@/features/chatbase';
import { GlobalModals } from '@/layouts/root-layout/global-modals';
import { Initializer } from '@/layouts/root-layout/initializers';
import { RootLayoutProviders } from '@/layouts/root-layout/providers';

import { googleSansFlex } from '@/layouts/root-layout/root-layout.utils';
import { fetchUserWithSettings } from '@/utils/user/server';
import { BodyScripts } from './body-scripts';
import { GlobalToasts } from './global-toasts';

interface RootLayoutProps extends PropsWithChildren {
  remoteConfigClientState: RemoteConfigClientState;
}

export const RootLayout: FC<RootLayoutProps> = async ({
  children,
  remoteConfigClientState,
}) => {
  const user = await fetchUserWithSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${googleSansFlex.className} bg-primary antialiased`}>
        <RootLayoutProviders
          remoteConfigClientState={remoteConfigClientState}
          user={user}
        >
          <Initializer>{children}</Initializer>
          <GlobalModals />
          <GlobalToasts />
          <Suspense>
            <SupportWidgetWrapper
              chatbaseFeatureFlag={remoteConfigClientState.featureFlags}
            />
          </Suspense>
        </RootLayoutProviders>
        <BodyScripts />
      </body>
    </html>
  );
};
