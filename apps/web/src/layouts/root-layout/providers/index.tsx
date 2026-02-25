'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { User } from '@repo/types/user';
import type { RemoteConfigClientState } from '@repo/utils/remote-config/remote-config.types';
import type { FC } from 'react';
import { AnalyticsContextProvider } from '@repo/contexts/analytics';
import { clientEnv } from '@repo/env/client';

import { Aggregator } from '@repo/libs/web-analytics/core/impl/analytics-provider-aggregator';
import { GtmAnalyticsProvider } from '@repo/libs/web-analytics/gtm/gtm-analytics-provider';
import { RemoteConfigStoreProvider } from '@repo/stores/remote-config-store';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Suspense, useEffect, useState } from 'react';
import { SidebarProvider } from '@/components/sidebar';
import { DocsChatProvider } from '@/contexts/ai-docs/docs-chat-context';
import { DocsEditorProvider } from '@/contexts/ai-docs/docs-editor-context';
import { ChatConfigProvider } from '@/contexts/chat-config-context';
import { ChatProvider } from '@/contexts/chat-context';
import { ChatHistoryProvider } from '@/contexts/chat-history-context';
import { HistoryProvider } from '@/contexts/history-context';
import { ImageGenConfigProvider } from '@/contexts/image-generation/image-gen-config-context';
import { ImageGenProvider } from '@/contexts/image-generation/image-gen-context';
import { OrganizationProvider } from '@/contexts/organization-context';
import { UserbackProvider } from '@/contexts/userback-context';
import { ThemeProvider } from '@/layouts/root-layout/providers/theme-provider';
import { GtmWrapper } from '@/libs/web-analytics/gtm/gtm-wrapper';
import { UserBasedFlagsStoreProvider } from '@/stores/user-based-flag-store';
import { UserStoreProvider } from '@/stores/user-store';
import { ReactQueryClientProvider } from './query-client-provider';

interface RootLayoutProvidersProps extends PropsWithChildren {
  remoteConfigClientState: RemoteConfigClientState;
  user: User | null;
}

export const RootLayoutProviders: FC<RootLayoutProvidersProps> = ({
  children,
  remoteConfigClientState,
  user,
}) => {
  const [aggregatorParams, setAggregatorParams] = useState(() => ({
    aggregator: new Aggregator([]),
    isAggregatorReady: false,
  }));

  useEffect(() => {
    if (clientEnv.NEXT_PUBLIC_IS_DEBUG) return;

    const gtmAnalyticProvider = new GtmAnalyticsProvider();
    const gtmWrapper = new GtmWrapper(gtmAnalyticProvider);

    setAggregatorParams({
      aggregator: new Aggregator([gtmWrapper]),
      isAggregatorReady: true,
    });
  }, []);

  return (
    <AnalyticsContextProvider {...aggregatorParams}>
      <HistoryProvider>
        <RemoteConfigStoreProvider initialState={remoteConfigClientState}>
          <ThemeProvider>
            <ReactQueryClientProvider>
              <NuqsAdapter>
                <Suspense>
                  <UserStoreProvider user={user}>
                    <UserBasedFlagsStoreProvider>
                      <OrganizationProvider>
                        <UserbackProvider>
                          <ChatHistoryProvider>
                            <ChatConfigProvider>
                              <ChatProvider>
                                <ImageGenConfigProvider>
                                  <ImageGenProvider>
                                    <DocsEditorProvider>
                                      <DocsChatProvider>
                                        <SidebarProvider className="block">
                                          {children}
                                        </SidebarProvider>
                                      </DocsChatProvider>
                                    </DocsEditorProvider>
                                  </ImageGenProvider>
                                </ImageGenConfigProvider>
                              </ChatProvider>
                            </ChatConfigProvider>
                          </ChatHistoryProvider>
                        </UserbackProvider>
                      </OrganizationProvider>
                    </UserBasedFlagsStoreProvider>
                  </UserStoreProvider>
                </Suspense>
              </NuqsAdapter>
            </ReactQueryClientProvider>
          </ThemeProvider>
        </RemoteConfigStoreProvider>
      </HistoryProvider>
    </AnalyticsContextProvider>
  );
};
