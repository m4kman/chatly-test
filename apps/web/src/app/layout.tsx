import type { PropsWithChildren } from '@repo/types/common';
import type { Metadata, Viewport } from 'next';

import type { FC } from 'react';
import { COMMON_METADATA } from '@repo/constants/metadata';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { getRemoteConfigState } from '@repo/utils/remote-config';
import { ErrorStatus } from '@/features/error-status';
import { MaintenancePage } from '@/features/maintenance-page';

import { RootLayout } from '@/layouts/root-layout';
import '@repo/ui/globals.css';
import 'katex/dist/katex.min.css';

export const metadata: Metadata = {
  title: COMMON_METADATA.title,
  icons: {
    icon: [
      {
        url: `${ABSOLUTE_ROUTES.FAVICON}?v=7`,
        href: `${ABSOLUTE_ROUTES.FAVICON}?v=7`,
        fetchPriority: 'high',
        type: 'image/png',
      },
      {
        media: '(prefers-color-scheme: light)',
        url: `${ABSOLUTE_ROUTES.FAVICON_DARK}?v=7`,
        href: `${ABSOLUTE_ROUTES.FAVICON_DARK}?v=7`,
        fetchPriority: 'high',
        type: 'image/png',
      },
      {
        media: '(prefers-color-scheme: dark)',
        url: `${ABSOLUTE_ROUTES.FAVICON_LIGHT}?v=7`,
        href: `${ABSOLUTE_ROUTES.FAVICON_LIGHT}?v=7`,
        fetchPriority: 'high',
        type: 'image/png',
      },
    ],
  },
  description: COMMON_METADATA.description,
  alternates: {
    canonical: clientEnv.NEXT_PUBLIC_APP_URL,
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

export const viewport: Viewport = {
  maximumScale: 1,
};

const Layout: FC<PropsWithChildren> = async ({ children }) => {
  const remoteConfigValues = await getRemoteConfigState();

  const { isAppDown } = remoteConfigValues.server;
  const { appUnderMaintenance } = remoteConfigValues.client;

  if (appUnderMaintenance.isEnabled) {
    return <MaintenancePage endTime={appUnderMaintenance.endTime} />;
  }

  if (isAppDown) {
    return (
      <ErrorStatus
        title={`Oops! ${clientEnv.NEXT_PUBLIC_BRAND_NAME} is currently down :(`}
        description={
          'We are trying to fixing it as soon as possible.\nPlease try again later.'
        }
      />
    );
  }

  return (
    <RootLayout remoteConfigClientState={remoteConfigValues.client}>
      {children}
    </RootLayout>
  );
};

export default Layout;
