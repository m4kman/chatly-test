'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { ThemeProvider as NextThemeProvider } from 'next-themes';
import { usePathname } from 'next/navigation';

import { shouldForceTheme } from './theme-provider.utils';

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();
  const forcedThemeRoutes = useRemoteConfigStoreContext(
    (state) => state.forcedThemeRoutes
  );

  return (
    <NextThemeProvider
      enableSystem
      attribute="class"
      disableTransitionOnChange
      forcedTheme={shouldForceTheme(pathname, forcedThemeRoutes)}
    >
      {children}
    </NextThemeProvider>
  );
};
