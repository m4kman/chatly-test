'use client';

import type { PropsWithChildren } from '@repo/types/common';
import type { RemoteConfigClientState } from '@repo/utils/remote-config/remote-config.types';
import { createContext, use, useState } from 'react';
import { create, useStore } from 'zustand';

const createRemoteConfigStore = (initialState: RemoteConfigClientState) => {
  return create<RemoteConfigClientState>(() => ({
    ...initialState,
  }));
};

const RemoteConfigStoreContext = createContext<ReturnType<
  typeof createRemoteConfigStore
> | null>(null);

export const useRemoteConfigStoreContext = <T,>(
  selector: (state: RemoteConfigClientState) => T
): T => {
  const store = use(RemoteConfigStoreContext);
  if (!store) {
    throw new Error(
      'useRemoteConfigStoreContext must be used within a RemoteConfigStoreProvider'
    );
  }

  return useStore(store, selector);
};

export const RemoteConfigStoreProvider = ({
  initialState,
  children,
}: PropsWithChildren<{ initialState: RemoteConfigClientState }>) => {
  const [store] = useState(() => createRemoteConfigStore(initialState));
  return (
    <RemoteConfigStoreContext value={store}>
      {children}
    </RemoteConfigStoreContext>
  );
};
